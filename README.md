# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> SecOpsDash

<!-- film -->
![Ten seconds of SecOpsDash: a note on the worst alert, the alert goes up, and one button writes the handover](docs/about/flow.gif)

The shift’s screen, from the worst alert to the handover note.

**[Open it](https://siteq8.github.io/secopsdash/)** | [How it works](https://siteq8.github.io/secopsdash/about/) | [بالعربية](#بالعربية)
<!-- /film -->

It comes with a sample shift from a fictional company: 14 alerts, those that wait first and the most severe on top, the week behind them and five vulnerabilities. Each alert says what was seen and what to check first. It is not connected to a SIEM or to any other system.

## What you can do in it

- **Queue.** Search, or show one level or one state. Take an alert, escalate it, close it or mark it as false, and write a note on it. The line at the top counts the alerts that wait, and says how long the oldest has waited and how soon someone usually takes one.
- **Handover.** One button turns the open alerts and your notes into a text for the next shift.
- **This week.** Alerts by day and by kind, how long it took to notice an attack and to stop it, and the rules with the most false alerts.
- **Vulnerabilities.** The open ones, with the next step for each.

The up and down arrows move through the queue. The page opens dark, and "Light" at the top switches it. What you do is kept in your browser, and "Start the shift again" clears it.

## Use it with your own alerts

1. Copy the `docs` folder.
2. Replace what is in `docs/data.js`. The comment at its top explains the fields.
3. Open `docs/index.html` in a browser. It needs no server and no installation.

With alerts from your own closed cases it makes a triage exercise for new analysts.

## Limits

- It reads nothing from a SIEM, an EDR or any other source, and no new alert arrives by itself.
- It is for one analyst in one browser. There are no users and nothing is shared.
- The CVE numbers in the sample start with CVE-0000 and do not exist.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Chapter 19 of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), lists what a detection team here should watch for, from mailbox rules to the first signs of ransomware, and follows one morning of triage. The alerts of this shift are the same cases, laid out for practice.

SecOpsDash is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
شاشة نوبة المراقبة، من أشد تنبيه إلى ورقة التسليم.

**[افتحها](https://siteq8.github.io/secopsdash/)** | [شرحها](https://siteq8.github.io/secopsdash/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

في فصل العمليات الأمنية من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) قصة محلل وحيد كان يصله 1200 تنبيه في اليوم فأغلق معها تنبيهين صادقين، ولم يكتشف الاختراق إلا بعد أربعة أشهر، وهذه النوبة تمرين على تلك القصة، ففيها تنبيهان لا يظهر خطرهما حتى تقرأهما معا.

&rlm;SecOpsDash من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE).
