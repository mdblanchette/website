---
layout: post
title: "GeoRisk-Spark: Does Federal Disaster Aid Follow the Damage?"
date: 2026-12-16 00:00:00
description: a pyspark pipeline comparing federal disaster aid with recorded storm damage across u.s. counties
tags: pyspark big-data gcp
categories: course-projects
---

For my Big Data class at NYU, my team of three built a PySpark pipeline on Google Cloud Dataproc to check whether federal disaster aid actually lines up with the storm damage recorded in each U.S. county from 2015 to 2024.

I built the ingestion stage: cleaning 128.6 GB (about 120M records) from four federal data sources and joining them by county into a panel of 83,757 county-storm cases. Along the way I:

- Cut the panel build from 726 to 105 seconds by merging 10,008 tiny output files into 11
- Fixed renumbered weather-zone codes that were dropping storm damage from the joins, raising the share of damage matched to a county from 79% to 98%

The headline finding: $48.7bn of recorded storm damage (21% of the total in the 50 states and DC) came from storms that never received a federal disaster declaration.

Check out the project on [GitHub](https://github.com/mdblanchette/csgy6513-project).
