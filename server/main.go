package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"sort"
	"strconv"
	"sync"
)

type Score struct {
    Name  string `json:"name"`
    Score int    `json:"score"`
    Time  string `json:"time"`
    Rank  int    `json:"rank"`
}

type ScoreResponse struct {
    Scores     []Score `json:"scores"`
    Total      int     `json:"total"`
    Rank       int     `json:"rank,omitempty"`
    Percentile int     `json:"percentile,omitempty"`
}

var (
    scores []Score
    mutex  sync.RWMutex
)

func main() {
    // Enable CORS
    handler := corsMiddleware(http.HandlerFunc(handleScores))
    
    fmt.Println("Server starting on :8080...")
    log.Fatal(http.ListenAndServe(":8080", handler))
}

func corsMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        // Allow requests from your game's domain
        w.Header().Set("Access-Control-Allow-Origin", "*")
        w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

        if r.Method == "OPTIONS" {
            w.WriteHeader(http.StatusOK)
            return
        }

        next.ServeHTTP(w, r)
    })
}

func handleScores(w http.ResponseWriter, r *http.Request) {
    switch r.Method {
    case "GET":
        getScores(w, r)
    case "POST":
        postScore(w, r)
    default:
        http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
    }
}

func getScores(w http.ResponseWriter, r *http.Request) {
    page, _ := strconv.Atoi(r.URL.Query().Get("page"))
    limit, _ := strconv.Atoi(r.URL.Query().Get("limit"))

    if page < 1 {
        page = 1
    }
    if limit < 1 {
        limit = 5
    }

    mutex.RLock()
    defer mutex.RUnlock()

    // Sort scores in descending order
    sortedScores := make([]Score, len(scores))
    copy(sortedScores, scores)
    sort.Slice(sortedScores, func(i, j int) bool {
        return sortedScores[i].Score > sortedScores[j].Score
    })

    // Update ranks
    for i := range sortedScores {
        sortedScores[i].Rank = i + 1
    }

    // Calculate pagination
    start := (page - 1) * limit
    end := start + limit
    if start >= len(sortedScores) {
        start = 0
        end = 0
    }
    if end > len(sortedScores) {
        end = len(sortedScores)
    }

    response := ScoreResponse{
        Scores: sortedScores[start:end],
        Total:  len(sortedScores),
    }

    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(response)
}

func postScore(w http.ResponseWriter, r *http.Request) {
    var newScore Score
    if err := json.NewDecoder(r.Body).Decode(&newScore); err != nil {
        http.Error(w, err.Error(), http.StatusBadRequest)
        return
    }

    mutex.Lock()
    scores = append(scores, newScore)

    // Sort scores to calculate rank and percentile
    sortedScores := make([]Score, len(scores))
    copy(sortedScores, scores)
    sort.Slice(sortedScores, func(i, j int) bool {
        return sortedScores[i].Score > sortedScores[j].Score
    })

    // Find rank of new score
    rank := 1
    for i, score := range sortedScores {
        if score.Name == newScore.Name && score.Score == newScore.Score {
            rank = i + 1
            break
        }
    }

    // Calculate percentile
    percentile := 100 - ((float64(rank) / float64(len(scores))) * 100)
    mutex.Unlock()

    response := ScoreResponse{
        Rank:       rank,
        Percentile: int(percentile),
    }

    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(response)
} 