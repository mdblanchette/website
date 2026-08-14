---
layout: post
title: AI Algorithmic Trading Bot
date: 2023-12-02 00:00:00
description: a small bot i played around with that traded stocks based on news sentiment
tags: algotrading sentiment-analysis
categories: personal-projects
tabs: true
---

I wanted to get first-hand experience with algotrading using Python so I spent a few months going over some tutorials on YouTube and reading through [Alpaca](https://alpaca.markets/) and [Lumibot](https://github.com/Lumiwealth/lumibot) documentation. The trading strategy was to trade stocks based on the ticker's news sentiment each day, buying if it was "good" news and selling if it was "bad" news. This sentiment was determined by using PyTorch and Hugging Face models. Lumibot was used to backtest the strategy and call Alpaca to execute the trades.

In reality, this probably won't be an effective strategy since the news would most likely already be priced in, but it was still a fun learning experience to see how I can creatively use these tools to position my investment strategies.
