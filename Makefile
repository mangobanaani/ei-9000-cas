.PHONY: dev build test test-watch test-e2e lint typecheck clean preview install all

install:
	npm install

dev:
	npm run dev

build:
	npm run build

test:
	npm run test

test-watch:
	npm run test:watch

test-e2e:
	npm run build && npm run test:e2e

lint:
	npm run lint

typecheck:
	npx tsc --noEmit

clean:
	rm -rf dist node_modules/.tmp

preview:
	npm run preview

all: typecheck lint test build
