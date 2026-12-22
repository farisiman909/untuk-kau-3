// tests go here; this will not be compiled when this package is used as an extension.
control.assert(formatTime(0) == "00:00", "time test 1")
control.assert(formatTime(7 * 3600 + 45 * 60 + 30) == "07:45", "time test 2")
control.assert(formatTime(86399) == "23:59", "time test 3")
control.assert(wrapDay(86400) == 0, "time test 4")
control.assert(wrapDay(-60) == 86340, "time test 5")
