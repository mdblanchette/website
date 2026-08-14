---
layout: page
permalink: /contact/
title: contact
description:
nav: true
nav_order: 6
---

<div class="post">
  <article>
    <div class="cv">
      {% assign resume = site.data.resume %}
      {% for data in resume %}
        {% if data[0] == 'basics' %}
          <div class="card p-3">
            <p><strong>Name: </strong>{{ data[1].name }}</p>
            <p><strong>Email: </strong><a href="mailto:{{ data[1].email }}">{{ data[1].email }}</a></p>
            <p><strong>GitHub: </strong><a href="https://github.com/{{ data[1].github }}">{{ data[1].github }}</a></p>
            <p><strong>LinkedIn: </strong><a href="https://www.linkedin.com/in/{{ data[1].linkedin }}">{{ data[1].linkedin }}</a></p>
          </div>
        {% endif %}
      {% endfor %}
    </div>
  </article>
</div>
