RoseApp.module('admin/sett-render', function () {

function settRender(){const s=settGet();$('st_sound').checked=!!s.sound;$('st_print').checked=!!s.print;$('st_prev').checked=!!s.prev}
return [settRender];
});
