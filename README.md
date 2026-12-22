<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="SecOpsDash">
  </picture>
</p>
<!-- /logo -->

# SecOpsDash

The screen of a shift in a security operations center. The alerts that wait come first, the most severe on top. Each one says what was seen and what to check first, and at the end of the shift the page writes the handover note.

[Open it](https://siteq8.github.io/secopsdash/)

![The alert queue with one alert chosen, what was seen and what to check first](docs/about/shot-en.webp)

It comes with a sample shift from a fictional company: 14 alerts, the week behind them and five vulnerabilities. It is not connected to a SIEM or to any other system.

## What you can do in it

- **Queue.** Search, or show one level or one state. Take an alert, escalate it, close it or mark it as false, and write a note on it. The figures at the top count the alerts that wait, how long the oldest has waited and the usual wait before someone takes one.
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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

SecOpsDash is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). When a new way of attacking shows up in the Gulf, an alert about it is added to the shift here, and then it moves into the triage exercises of the book. It adds:

- 13 techniques from MITRE ATT&CK, each in an alert as it reaches the analyst (chapter 2, Threat Actors and Landmark Incidents)
- Alerts to practise triage on, each with what to check first (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- Two alerts about one computer that become one incident when they are read together (chapter 19, Security Operations, Threat Intelligence and Incident Response)

The [About page](https://siteq8.github.io/secopsdash/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

شاشة لنوبة العمل في مركز عمليات الأمن، فيها التنبيهات مرتبة بحسب خطورتها وما يفحص أولا في كل تنبيه، ثم مذكرة تسلم بها النوبة إلى التي بعدها.

أعدها [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

حين يظهر في المنطقة أسلوب هجوم جديد يضاف تنبيه عنه إلى النوبة هنا، ثم ينقل إلى تمارين الفرز في الكتاب.

- 13 تقنية من MITRE ATT&CK، كل واحدة منها في تنبيه كما يصل إلى المحلل (الفصل 2، التهديدات والمهاجمون)
- تنبيهات يتدرب عليها القارئ على الفرز، ومع كل تنبيه ما يفحص أولا (الفصل 14، مراقبة الأمن والعمليات الأمنية)
- تنبيهان على جهاز واحد يصيران حادثة واحدة إذا قرئا معا (الفصل 15، الاستجابة للحوادث والتحقيق الرقمي)

في [صفحة عن الأداة](https://siteq8.github.io/secopsdash/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE).
