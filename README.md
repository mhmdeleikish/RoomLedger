# RoomLedger

قسّم مصاريف السكن — سجّل مين دفع، واعرف مين يحوّل لمين بالدينار الأردني حتى تتساوى الحصص.

![Arabic interface](preview.png)

## Run

Download the repository and open `index.html` in a modern browser. No install, server, external library or account is necessary. Use **مسح البيانات** to clear the initial demonstration, or **تحميل المثال** to restore it. Print the results or save a PDF with your browser.

## Equal-share settlement

Enter a separate payment for each cost. Add a zero payment for housemates who paid nothing. Identical names are combined. Every person shares all listed costs equally. Amounts are rounded to integer fils, with leftover fils assigned in first-entry order. The greedy matching algorithm produces a balanced settlement, not necessarily the fewest transfers. No money is moved.

## Privacy and storage

The app uses a project-specific localStorage key. It has no backend or analytics. Storage is browser-specific, can be cleared and is not encrypted. Avoid sensitive data on shared devices. The hosted edition and downloaded copies may have separate storage.

## Tests

Use Python 3.10+ and Playwright. Run the following in the project folder.

```sh
python -m pip install playwright
python -m playwright install chromium
python test_app.py
```

Set CHROMIUM to an existing Chromium executable if needed. The tests run on a local file and include a narrow viewport and persistence checks.

[Hosted edition](https://mhmdeleikish.github.io/StudentShelf/RoomLedger.html)
