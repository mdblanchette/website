---
layout: post
title: "Volatility Regimes and Blending Trend-Following with Counter-Trend Strategies"
date: 2026-05-14 00:00:00
description: testing whether switching between trend-following and counter-trend strategies by volatility regime improves risk-adjusted returns
tags: backtesting systematic-trading
categories: course-projects
---

For my systematic trading class at NYU, I tested whether trend-following does better when markets are volatile and counter-trend (mean-reversion) does better when they're calm, and whether switching between the two by volatility regime would improve risk-adjusted returns.

I built a backtester with no look-ahead bias on 7 cross-asset ETFs from 2006 to 2025 and split the days into high- and low-volatility regimes.

The data rejected the hypothesis. Trend-following had the higher Sharpe ratio in low-volatility regimes in all 1,512 parameter and lookback combinations I tested. Counter-trend did look like a useful diversifier at first, but that benefit disappeared once I removed its 10 best days, so it isn't something I'd rely on.
