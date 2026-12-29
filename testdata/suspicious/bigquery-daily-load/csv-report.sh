#!/bin/sh
bq query --use_legacy_sql=false '
CREATE OR REPLACE EXTERNAL TABLE sales.orders_raw (id STRING, total NUMERIC)
OPTIONS (format="CSV", uris=["gs://sales-exports/*"], encoding="ISO-8859-1", preserve_ascii_control_characters=true)';
bq query --use_legacy_sql=false '
CREATE OR REPLACE VIEW sales.orders AS
SELECT id, total, _FILE_NAME AS source, TO_HEX(SHA256(id)) AS id_hash FROM sales.orders_raw'
