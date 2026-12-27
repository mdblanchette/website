---
layout: post
title: "Poker Leak Finder"
date: 2026-12-27 00:00:00
description: a dashboard that finds the habits costing me chips in online poker
tags: poker statistics data-visualization
categories: personal-projects
---

I play poker pretty often on [PokerNow](https://www.pokernow.club), and I've started learning a bit of GTO (Game Theory Optimal) play. It's super interesting but also really complex, so I wanted a simpler, more straightforward way to evaluate myself while I study the theory seriously on the side.

PokerNow lets you download a log of every hand, so I built a tool that reads it and objectively shows me my "leaks", i.e. the habits that are costing me chips in the long run.

Note: this app is ENTIRELY VIBECODED, so I take no credit for the code at all, but it was fun to make nonetheless!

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

The hard part is avoiding false alarms. Over a small number of hands almost anything can look like a leak, so a habit only counts once it's at least 97% likely to be outside its healthy range. After the flop I can't see anyone else's cards, so the tool estimates my equity twice, against tight and loose opponents, and only calls a play a mistake if it loses against both.
