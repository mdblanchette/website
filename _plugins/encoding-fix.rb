# Force UTF-8 as the default external encoding for the whole build.
#
# When the shell doesn't export a UTF-8 locale (LANG/LC_ALL), Ruby falls back to
# US-ASCII and any gem that does a bare File.read chokes on non-ASCII content —
# e.g. jekyll-jupyter-notebook fails on nbconvert's HTML output ("invalid byte
# sequence in US-ASCII"). Everything in this site is UTF-8, so make that explicit.
Encoding.default_external = Encoding::UTF_8
