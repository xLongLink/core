.PHONY: docs
docs:
	bun install --cwd core --frozen-lockfile
	bun run --cwd core build
	bun install --cwd docs --frozen-lockfile
	bun run --cwd docs dev
