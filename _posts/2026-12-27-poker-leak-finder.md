---
layout: post
title: "Poker Leak Finder"
date: 2026-12-27 00:00:00
description: a dashboard that finds the habits costing me chips in online poker
tags: poker statistics data-visualization
categories: personal-projects
---

I play poker on [PokerNow](https://www.pokernow.club), usually a few hands at a time, and I wanted to know which habits were costing me chips without keeping notes by hand. PokerNow lets you download a log of every hand, so I built a tool that reads it.

**Poker Leak Finder** does three things:

- Tracks 17 habits, like playing too many hands or calling too many raises, and shows whether each one is getting better or worse
- Flags single hands that were clear mistakes, by checking starting hands against published charts and estimating my equity on each street
- Shows what to do with every starting hand from each seat, with my own hands marked

<div class="row mt-3 justify-content-center">
    <div class="col-12 mt-3 mt-md-0">
        {% include video.liquid path="assets/video/poker-leak-finder-demo.mp4" class="img-fluid rounded z-depth-1" controls=true %}
    </div>
</div>
<div class="caption">
    A tour of the tool, using 800 hands from a simulated player.
</div>

The hard part was avoiding false alarms. Over a small number of hands almost anything can look like a leak, so a habit only counts once it's at least 97% likely to be outside its healthy range. After the flop I can't see anyone else's cards, so the tool estimates my equity twice, against tight and loose opponents, and only calls a play a mistake if it loses against both.

It's a single web page with no server behind it, and I built it with Claude.
