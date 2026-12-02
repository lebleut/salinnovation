---
title: "WordPress JavaScript or CSS Changes Not Updating? Check This Cloudflare Setting!"
summary: "Your WordPress JavaScript or CSS changes aren't showing up? Cloudflare's Ignore Query String caching level may be the cause."
date: 2026-12-02
tags:
  - Wordpress
  - Cloudflare
---

Have you ever spent time debugging a WordPress website, modifying your JavaScript or CSS files, changing their version numbers, and clearing every cache you can think of, only to find that your browser keeps loading the old content? It's frustrating, especially when everything seems correctly configured and there are no obvious errors. If you're using Cloudflare, the cause might be a simple but easily overlooked caching setting.

## The problem

WordPress uses version query strings to tell browsers and caching systems when an asset has changed. For example:

```text
custom-script.js?ver=1.0.4
custom-script.js?ver=1.0.5
```

Normally, these are treated as two different URLs, allowing the updated file to be requested and cached separately. However, if Cloudflare's **Caching Level** is set to **Ignore Query String**, it ignores everything after the `?` when identifying cached resources. As a result, both URLs can point to the same cached file. Even though WordPress generates a new version number, Cloudflare may continue serving the old content.

## The solution

1. Log in to your Cloudflare dashboard.
2. Select your website.
3. Navigate to **Caching → Configuration**.
4. Find **Caching Level**.
5. Change it from **Ignore Query String** to **Standard**.

With Standard caching, Cloudflare considers query parameters when identifying cached resources, allowing versioned assets to be cached separately.

## Bonus: Automate WordPress asset versioning

Instead of manually changing the version number in `functions.php`, use PHP's `filemtime()`:

```php
$file = get_stylesheet_directory() . '/custom-script.js';

wp_enqueue_script(
    'custom-script',
    get_stylesheet_directory_uri() . '/custom-script.js',
    array(),
    filemtime($file),
    true
);
```

This automatically generates a new version whenever the file is modified.

**Takeaway:** If your WordPress CSS or JavaScript changes aren't showing up despite clearing the cache and updating asset versions, check Cloudflare's Caching Level. The `Ignore Query String` setting might be the culprit!
