# Configuration file for the Sphinx documentation builder.
#
# For the full list of built-in configuration values, see the documentation:
# https://www.sphinx-doc.org/en/master/usage/configuration.html

import ablog

# -- Project information -----------------------------------------------------
# https://www.sphinx-doc.org/en/master/usage/configuration.html#project-information

project = 'Personal Site'
copyright = '2023, Yael Namen'
author = 'Yael Namen'

# -- General configuration ---------------------------------------------------
# https://www.sphinx-doc.org/en/master/usage/configuration.html#general-configuration

extensions = [
    "myst_nb",
    'ablog',
    'sphinx.ext.intersphinx',
    'sphinx.ext.extlinks',
]

templates_path = ['_templates', ablog.get_html_templates_path()]
exclude_patterns = []


# -- Options for HTML output -------------------------------------------------
# https://www.sphinx-doc.org/en/master/usage/configuration.html#options-for-html-output

html_theme = 'sphinx_book_theme'
html_static_path = ['_static']

# -- ABlog Options ----------------------------------------------------

ablog_website = "../build/html"
ablog_doctrees = "../build/doctrees"

# The "title" for the blog, used in active pages.  Default is ``'Blog'``.
blog_title = "Recursively Fabulous"
blog_baseurl = "https://recfab.net"

# Choose to archive only post titles. Archiving only titles can speed
# up project building.
# blog_archive_titles = False

# -- Blog Authors, Languages, and Locations -----------------------------------

# A dictionary of author names mapping to author full display names and
# links. Dictionary keys are what should be used in ``post`` directive
# to refer to the author.  Default is ``{}``.
blog_authors = {
    "Yael Namen": ("Yael Namen", None),
}
# -- ABlog Sidebars -------------------------------------------------------

# There are seven sidebars you can include in your HTML output.
# postcard.html provides information regarding the current post.
# recentposts.html lists most recent five posts. Others provide
# a link to a archive pages generated for each tag, category, and year.
# In addition, there are authors.html, languages.html, and locations.html
# sidebars that link to author and location archive pages.
html_sidebars = {
    '**': [
        # 'about.html',
        'postcard.html',
        # 'navigation.html',
        'recentposts.html',
        'tagcloud.html',
        'categories.html',
        'archives.html',
        'searchbox.html',
    ],
}

source_suffix = {
    '.rst': 'restructuredtext',
    '.ipynb': 'myst-nb',
    '.myst': 'myst-nb',
}
