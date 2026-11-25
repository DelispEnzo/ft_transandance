all: up

up:
	@test -f .env || (echo "Erreur : crée le fichier .env (cp .env.example .env)" && exit 1)
	docker compose up --build -d

down:
	docker compose down

logs:
	docker compose logs -f

clean:
	docker compose down -v

re: clean up

.PHONY: all up down logs clean re
