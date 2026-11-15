<?php
/**
 * Warrior Within — PRIVATE SETTINGS (template)
 *
 * 1. Make a copy of this file named  config.php  in the same folder (warrior-private/).
 * 2. Fill in the values below.
 * 3. Never share config.php, and never put it inside the website folder.
 *
 * Update ZIPs never include config.php, so your settings are never overwritten.
 */
return [
    // From cPanel → MySQL Database Wizard. On Namecheap the host is almost always "localhost".
    'db_host' => 'localhost',
    'db_name' => 'CPANELUSER_warrior',      // e.g. abcd1234_warrior
    'db_user' => 'CPANELUSER_wwapp',        // e.g. abcd1234_wwapp
    'db_pass' => 'PASTE-THE-DATABASE-PASSWORD-HERE',

    // The demo's web address, exactly as people will type it (https, no trailing slash).
    'app_url' => 'https://help.warriorwith.in',

    // A long secret phrase YOU choose (at least 20 characters). It is needed once, to create the
    // first administrator account on the setup screen. After an admin exists, setup is locked.
    'setup_code' => 'CHOOSE-A-LONG-SECRET-PHRASE-HERE',

    // Keep true on the real site (cookies only travel over https).
    'cookie_secure' => true,

    // Sessions: sign people out after this many minutes of inactivity, and after this many hours in total.
    'idle_timeout_minutes' => 120,
    'absolute_timeout_hours' => 12,

    'timezone' => 'America/Phoenix',
];
