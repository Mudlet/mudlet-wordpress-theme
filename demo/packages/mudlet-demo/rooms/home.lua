-- The Front Page. The room the visitor lands in.

local SITE = require('mudlet-demo.site')
local dl = require('mudlet-demo.download')
local core = require('mudlet-demo.core')
local URL = require('mudlet-demo.urls')
local inventory = require('mudlet-demo.inventory')
local season = require('mudlet-demo.season')
local C, say, link, cmd = core.C, core.say, core.link, core.cmd
local spell, spellCap, thousands = core.spell, core.spellCap, core.thousands
local someGames, currentBuild, press = dl.someGames, dl.currentBuild, dl.press

return {
    title = 'The Front Page',
    -- A function, not a string: the shelves hold however many worlds Mudlet
    -- currently ships, and the room is described after the seed lands.
    desc = function()
        return 'A wide room under a banner in letters cut deep into a sandstone arch: '
            .. 'play immersive, multiplayer, pure-text games. Below it, one green '
            .. 'button, worn smooth in the middle. Shelves down the near wall hold '
            .. spell(SITE.games.count) .. ' boxed worlds. On a plinth in the centre '
            .. 'someone has left a terminal running a small MUD; you lean over it, '
            .. 'and lean over it, and lean over it.'
    end,
    exits = { north = 'news', east = 'gallery', down = 'vault', west = 'commons' },
    things = {
        {
            name = 'the banner',
            keys = { 'banner', 'letters', 'headline', 'sign' },
            look = function()
                say(C.text, 'Hand-set, and slightly uneven if you stand close. It says what the ',
                    'real front page says: the games are text, the text is multiplayer, ',
                    'and forty years in, that is still enough.')
                say(C.dim, 'It is also, word for word, ', link('the front page', URL.home), C.dim .. '.')
            end,
        },
        {
            name = 'the green button',
            keys = { 'button', 'green button', 'orange button', 'download button' },
            grab = press,
            look = function()
                say(C.text, 'Big. Green. Worn smooth by a great many hands. It reads DOWNLOAD ',
                    'MUDLET, and it is not a metaphor for anything — it does that.')
                local build = currentBuild()
                if build then
                    say(C.dim, 'Pressing it downloads ', build.what,
                        ', which is the one for the machine you are reading this on.')
                end
                say(C.dim, 'You could ', cmd('press it', 'press button', 'press the button', C.dim),
                    C.dim, ', or go ', cmd('down', 'down', 'go down', C.dim),
                    C.dim, ' and take the crates one at a time.')
            end,
        },
        {
            name = 'the shelves',
            keys = { 'shelves', 'shelf', 'boxes', 'worlds', 'games', 'muds' },
            url = URL.download,
            look = function()
                local named = someGames(12)
                local rest = SITE.games.count - #named
                say(C.text, spellCap(SITE.games.count), ' boxes, a hostname stencilled on ',
                    'each lid: ', table.concat(named, ', '),
                    rest > 0 and (', and ' .. spell(rest) .. ' more.') or '.')
                say(C.dim, 'Mudlet ships with the lot. None of them will ask you for a port number.')
            end,
        },
        {
            name = 'a terminal on a plinth',
            keys = { 'terminal', 'plinth', 'screen', 'demo' },
            look = function()
                say(C.text, 'The screen shows a room description. The room is this one. In it, ',
                    'someone is leaning over a terminal.')
                say(C.text, 'You have found the demo. This is Mudlet Web — Mudlet\'s ',
                    'browser edition — running in this tab with nothing connected to ',
                    'anything. The client itself is TypeScript, but the scripting under ',
                    'it is not: a real Lua 5.1 and a real PCRE2, both arriving as ',
                    'WebAssembly, which is why a Mudlet package runs here unchanged. ',
                    'Every line you type is answered by one ',
                    thousands(inventory.lines), ' lines long.')
                say(C.dim, 'Prove it: ',
                    cmd('lua echo("hello from Lua")', 'lua echo("hello from Lua")',
                        'run it in the demo\'s own Lua VM', C.dim))
            end,
        },
        {
            -- One night a year, and the way down to what the cellar has on it
            -- that night. Not in the description, so the hero's scripted copy
            -- of this room stays true on the 31st as well.
            name = 'a pumpkin',
            keys = { 'pumpkin', 'jack', 'lantern', 'candle', 'flame' },
            when = season.halloween,
            look = function()
                say(C.text, 'Somebody has set a pumpkin on the plinth beside the terminal and ',
                    'carved a prompt into it: a > and a cursor, which is a lot to ask of a ',
                    'candle. The cursor blinks. The candle is doing its best.')
                say(C.dim, 'The flame leans hard towards the stairs, as though something ',
                    'were breathing up them from further ',
                    cmd('down', 'down', 'go down', C.dim), C.dim,
                    ' than the vault goes.')
            end,
        },
    },
}
