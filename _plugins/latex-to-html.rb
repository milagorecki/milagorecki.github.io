require 'bibtex'

# Custom BibTeX filter that converts LaTeX formatting commands to HTML.
# Add 'latex_html' to the bibtex_filters list in _config.yml (before 'latex').
class BibTeX::Filters::LatexHtml < BibTeX::Filter
  def apply(value)
    value.to_s
      .gsub(/\\emph\{([^}]+)\}/, '<em>\1</em>')
      .gsub(/\\textit\{([^}]+)\}/, '<em>\1</em>')
      .gsub(/\\textbf\{([^}]+)\}/, '<strong>\1</strong>')
      .gsub(/\\texttt\{([^}]+)\}/, '<code>\1</code>')
  end
end
