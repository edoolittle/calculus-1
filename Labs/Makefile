# Independent PDF targets for the full manual and standalone module wrappers.
PDFLATEX ?= pdflatex
LATEXFLAGS ?= -interaction=nonstopmode -halt-on-error -file-line-error
BUILD := build
MANUAL := MATH110-Lab-Instructor-Manual
MODULES := $(patsubst %.tex,%,$(wildcard LAB*.tex))
MODULE_SOURCES := $(wildcard modules/*.tex)

.PHONY: all pdf manual modules clean $(MODULES)
all: manual modules
pdf: all
manual: $(BUILD)/$(MANUAL).pdf
modules: $(addprefix $(BUILD)/,$(addsuffix .pdf,$(MODULES)))
$(MODULES): %: $(BUILD)/%.pdf

$(BUILD):
	mkdir -p $@

$(BUILD)/%.pdf: %.tex lab-common.tex $(MODULE_SOURCES) | $(BUILD)
	$(PDFLATEX) $(LATEXFLAGS) -output-directory=$(BUILD) $<
	$(PDFLATEX) $(LATEXFLAGS) -output-directory=$(BUILD) $<

clean:
	rm -rf $(BUILD)
