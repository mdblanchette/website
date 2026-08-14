# Opt in to the Rails 8.1 `to_time` behavior to silence the deprecation warning
# printed on every build (activesupport is pulled in by html-pipeline/jekyll-scholar).
require 'active_support'
ActiveSupport.to_time_preserves_timezone = :zone
