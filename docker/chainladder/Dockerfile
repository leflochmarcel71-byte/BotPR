# Même conteneur que bot-pr, avec ce qu'il faut pour les tests de chainladder-python.
FROM bot-pr
USER root
RUN pip install --no-cache-dir --timeout 120 --retries 10 "pandas>=2.3.3,!=3.0.4" "numpy>=2.3" "scikit-learn>=1.7.0" "sparse>=0.18" \
    "patsy>=1.0.2" dill matplotlib jinja2 lxml ruff==0.16.1
RUN pip install --no-cache-dir --timeout 120 --retries 10 ipython polars pyarrow dask
# chainladder lit sa propre version au démarrage : on déclare le nom sans installer le code (il est dans /workspace).
RUN d="$(python -c 'import site; print(site.getsitepackages()[0])')/chainladder-0.dist-info" && mkdir "$d" \
    && printf 'Metadata-Version: 2.1\nName: chainladder\nVersion: 0\n' > "$d/METADATA"
USER bot
