TOOL_DIR = .tool
BINNY = $(TOOL_DIR)/binny

$(BINNY):
	@mkdir -p $(TOOL_DIR)
	@curl -sSfL https://get.anchore.io/binny | sh -s -- -b $(TOOL_DIR)

bootstrap: $(BINNY)
	@$(BINNY) install -q
