package main

import (
	"log"
	"net/http"
)

func main() {
	fs := http.FileServer(http.Dir("youtalk-blog"))
	http.Handle("/", logRequests(fs))

	log.Printf("Раздаю статику из %q на http://localhost%s", "youtalk-blog", ":8080")
	if err := http.ListenAndServe(":8080", nil); err != nil {
		log.Fatalf("не удалось запустить сервер: %v", err)
	}
}

// logRequests логирует каждый входящий запрос.
func logRequests(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		log.Printf("%s %s", r.Method, r.URL.Path)
		next.ServeHTTP(w, r)
	})
}
