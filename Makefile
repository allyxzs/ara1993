.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1993 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1993 demo
grafico:
	./bin/ara1993 grafico assets/grafico.svg
serve:
	./bin/ara1993 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1993 grafico /tmp/ara1993-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1993-grafico-check.svg
	./bin/ara1993 demo > /dev/null
	./bin/ara1993 convert exemplo/convert.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
