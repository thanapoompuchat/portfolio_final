/* Centralize Management · expert review data.
   Source: Figma "Sitemap" file, Expert Review section. One entry per reviewed screen.
   Row: [b|k, heuristic, finding, recommendation, pattern]
   b = broke the heuristic, k = met it (kept on purpose). */
window.CZ_REVIEW = {
H: ["Visibility of system status","Match with the real world","User control and freedom","Consistency and standards","Error prevention","Recognition over recall","Flexibility and efficiency","Aesthetic and minimalist design","Recover from errors","Help and documentation"],
P: {
 def: "“Default” button: reset, restore or reload?",
 dup: "No duplicate check before saving",
 fb: "No success or error feedback after saving",
 imp: "No impact warning before deactivating",
 conf: "No review step before a high-impact action",
 uns: "Unsaved edits can be lost",
 rule: "Format, limits or file rules not shown up front",
 dens: "Too much on one screen",
 ro: "Read-only first, edit on purpose (kept)"
},
M: [
{m:"Login", s:[{n:"Login", f:[
 ["b",8,"Labels sit tight against the inputs, so the form reads as one block.","More space between label and input, on one spacing scale.","dens"],
 ["b",6,"“Username” does not say whether it means a username, an email or a staff ID.","Name the data: “Username / Staff ID”, or add helper text."],
 ["b",4,"The EN | TH switch floats apart from the login card.","Move the language switch next to the card or into the header."],
 ["b",8,"A small card in a lot of empty space makes the key task look minor.","Size the card and layout for a desktop viewport.","dens"],
 ["k",2,"Plain words: username, password, forgot password, sign in.","Keep the wording."],
 ["k",4,"The standard pattern: username, password, forgot, sign in.","Keep the pattern users already know."]
]}]},
{m:"Dashboard", s:[{n:"Gate dashboard", f:[
 ["b",6,"Status uses many colours and styles, so staff have to remember what each one means.","Colour, icon and label together, with a legend for rare states."],
 ["b",6,"The connection modal mixes main options and sub-options. It is unclear which checkboxes belong to which radio.","Group it: connection type, then systems, then extra checks, with indentation and helper text."],
 ["b",8,"Red borders on most gate cards. A critical fault looks the same as a normal state.","Red only where a person is needed. Tone down everything else."],
 ["b",8,"High information density. Staff scan every card to find the one that matters.","Per card: gate name, main status, critical issue, one primary action.","dens"],
 ["k",6,"The detail page is split into gate, devices, passenger result, timeline and biometrics.","Keep the sections. Make the headings stronger than the data."],
 ["k",7,"Dashboard, then settings, then detail lets staff drill down from the overview.","Keep the flow. Add a clear way back to the dashboard."]
]}]},
{m:"Reports", s:[
 {n:"Report menu", f:[
 ["b",8,"Reports are split into so many menu items that the sidebar becomes a long list to scan.","Group reports by topic (gates, people, biometrics, passports, watchlist, errors) and collapse each group.","dens"],
 ["b",5,"Many report names look alike (“Not found…”, “Check result…”, “count”), so picking the wrong one is easy.","Make names distinct and keep the same kind of report together."],
 ["b",6,"Staff have to remember where each report lives in the sidebar.","Add report search, categories, favourites and recently used."],
 ["b",8,"Every report has its own page, but the layouts and filters are nearly identical. Duplicate UI and duplicate dev work.","One shared report template. Only the report type and its filters change."],
 ["k",4,"Pages are consistent: filters on top, actions in the same place.","Keep one common layout for every report."],
 ["k",8,"Each report shows only the filters it needs.","Keep that, even inside a shared template."]
 ]},
 {n:"Report charts", f:[
 ["b",8,"The sidebar has many items and sub-items, so navigation is dense and slow to scan.","Group menus by task, collapse unused groups, show main items first.","dens"],
 ["b",7,"Charts stack vertically, so comparing them means a lot of scrolling.","Split the dashboard into tabs or collapsible sections by goal."],
 ["b",8,"Axis labels, values and secondary text are very small.","Larger axis and value text, fewer labels, tooltips for detail."],
 ["k",4,"Chart cards share one structure: title, summary, chart.","Keep the same card layout across the dashboard."],
 ["k",7,"Filters on top narrow what is shown.","Keep them. Add clear all and an active-filter count."]
 ]},
 {n:"Biometrics transfer", f:[
 ["b",8,"Many sections on one long page. Hard to see the whole picture.","Tabs or collapsible sections: overview, duplicate, retry, performance, detail.","dens"],
 ["b",6,"Success, fail, duplicate and retry rely heavily on colour.","Colour, icon and label together, with the same meaning everywhere."],
 ["b",10,"Retry and response-time charts show no threshold for “abnormal”.","Reference lines for warning and critical, with tooltips that explain them."],
 ["k",1,"A KPI summary on top shows system state at a glance.","Keep it. Add the time range and last updated."],
 ["k",3,"Search and clear buttons let staff back out of a filter.","Keep the reset. Make it return to a predictable default."]
 ]}
]},
{m:"Inquiry", s:[{n:"Passenger search", f:[
 ["b",8,"Many search fields at once, all with the same visual weight.","Group filters (person, trip, checkpoint, time) and hide rare ones under “More filters”.","dens"],
 ["b",7,"The sidebar holds so many functions that finding one takes time, especially across modules.","Menu search, pin or favourite, recently used, collapsible groups."],
 ["b",5,"“Enter at least one field” is only in helper text under the form. Easy to miss before searching.","Put the rule next to the search title and mark the minimum fields."],
 ["b",5,"The search button looks ready before the minimum criteria are met.","Disable search until the minimum is met, or validate inline.","conf"],
 ["b",2,"The “Default” button could mean reset filters, restore defaults or something else.","Call it “Clear filters” or “Reset”.","def"],
 ["b",2,"Thai and English terms mix on one page (Multi-site, Gate, Zone).","Keep domain terms but pair them: “ช่องตรวจ (Gate)”, or one term system-wide."],
 ["k",5,"Export stays disabled until there are results.","Keep it."],
 ["k",1,"An empty state and “0–0 of 0” make it clear there are no results.","Keep it. Add a hint before the first search."]
]}]},
{m:"Gate setup", s:[
 {n:"Automated gates", f:[
 ["b",5,"Leaving the page with unsaved edits gives no warning.","Ask before leaving: “You have unsaved changes.”","uns"],
 ["k",7,"The add-gate button sits by the list, so the task starts right there.","Keep it. Label it with the task: “Add automated gate”."],
 ["k",6,"Section headings group the form.","Keep the grouping. Name sections by task."]
 ]},
 {n:"Gate control & alerts", f:[
 ["b",1,"“Open” and “Close” are both coloured buttons. It is unclear which state the gate is in now, and which is the action.","Show the current status separately, then only the action that applies."],
 ["b",5,"Live settings are editable straight away. Easy to change by accident.","Read-only first. Press Edit before changing a setting."],
 ["k",6,"Settings are grouped into control and alert management.","Keep the same sections in view and edit mode."]
 ]}
]},
{m:"Certificates", s:[
 {n:"CSCA", f:[
 ["b",2,"The “Default” button could mean reset, restore or reload.","Call it “Clear filters” or “Reset”.","def"],
 ["b",5,"The upload area does not show file type, size limit or certificate rules.","Show the rules under the drop zone: .ldif, max size, version format.","rule"],
 ["k",7,"Search by file and version finds one certificate fast.","Keep it. Add clear filters as conditions grow."],
 ["k",6,"File name, version and upload date are all in the table.","Keep them. Add Active or Expired if the system has it."]
 ]},
 {n:"CVCA / DVCA", f:[
 ["b",5,"The upload area does not show file type, size limit or certificate rules.","Show the rules under the drop zone.","rule"],
 ["k",6,"File name and upload date are in the table.","Keep them. Add a status column."]
 ]},
 {n:"Revocation", f:[
 ["b",2,"The “Default” button could mean reset, restore or reload.","Call it “Clear filters” or “Reset”.","def"],
 ["b",5,"The upload area does not show file type, size limit or rules.","Show the rules under the drop zone.","rule"],
 ["k",7,"Search by file and version.","Keep it."],
 ["k",6,"Key data is in the table.","Keep it. Add a status column."]
 ]}
]},
{m:"Users & access", s:[
 {n:"Access rights", f:[
 ["b",2,"“Default” could mean reset filters or restore system defaults.","Call it “Clear filters”.","def"],
 ["b",8,"The add-rights modal has many fields with weak hierarchy between general, systems and data scope.","Clear sections: rights, systems, data scope, with more spacing.","dens"],
 ["k",6,"Checkboxes let admins pick several systems at once.","Keep them. Group by system type as the list grows."],
 ["k",1,"A green “Active” tag shows status at a glance.","Keep it. Make “Inactive” clearly different in text and colour."]
 ]},
 {n:"User registration", f:[
 ["b",6,"Many zones in one field are hard to check.","Group zones by airport. Add select all, clear all, view all."],
 ["k",7,"Add user sits by the user list.","Keep the CTA. Label it “Add user”."],
 ["k",6,"Labels above fields and grouped sections.","Keep them."]
 ]},
 {n:"Menu permissions", f:[
 ["b",8,"A very long list of menus. Several screens of scrolling to find one permission.","Group by module with collapsible sections.","dens"],
 ["b",5,"Rows of near-identical toggles. Easy to flip the wrong row or column.","Sticky column header and row highlight on hover or focus."],
 ["b",1,"No difference between saved values and edits not yet saved.","Highlight changed toggles and count them: “7 unsaved changes”."],
 ["b",7,"Save and cancel sit at the very bottom of a very long page.","A sticky action bar that is always visible."],
 ["b",7,"Setting many identical permissions means one toggle at a time.","Select all or clear all per module or column."],
 ["b",5,"Switching role or leaving the page can drop unsaved edits.","Warn before changing role, menu or page.","uns"],
 ["k",1,"Picking the role first scopes the matrix to that role.","Keep it. Show “Editing: Supervisor” above the matrix."],
 ["k",6,"Module names on the left show which system is being edited.","Keep it. Stronger headings between modules."]
 ]},
 {n:"Access approval", f:[
 ["b",2,"“Default” could mean reset the date, restore defaults or reload.","Say what it does: “Clear filters” or “Reset dates”.","def"],
 ["b",5,"Approve and reject change people’s access, but there is no review or confirm step.","Show a summary first: 5 users, their unit, the action. Then confirm.","conf"],
 ["b",5,"The “at least one field” rule is only in helper text under the form.","Put the rule by the search title.","rule"],
 ["b",5,"Search looks ready before the minimum is met.","Disable it or validate inline."],
 ["b",2,"The “Default” button again, next to search.","“Clear filters” or “Reset”.","def"],
 ["b",2,"Thai and English terms mixed (Multi-site, Gate, Zone).","Pair the terms or pick one system-wide."],
 ["k",5,"Export disabled until there are results.","Keep it."],
 ["k",1,"Clear empty state and “0–0 of 0”.","Keep it. Add a hint before the first search."]
 ]}
]},
{m:"Master data", s:[
 {n:"System config", f:[
 ["b",2,"“Default” could mean reset search, restore config or something else.","“Clear filters” or “Reset search”.","def"],
 ["b",8,"Long URLs and technical values make the table dense.","Truncate in the table. Full value in a tooltip or detail view.","dens"],
 ["b",10,"Config names and values are technical, with no format or example.","Helper text: an example key and the value type (URL, boolean, number).","rule"],
 ["b",5,"Nothing stops a duplicate config name in the same app and module.","Check for duplicates in real time, before save.","dup"],
 ["b",5,"App and module are linked, but the form does not filter modules by app.","Disable module until an app is picked, then show only its modules."],
 ["b",1,"No feedback after save.","Show success or error and update the row at once.","fb"],
 ["k",5,"Read-only list. Edit is a deliberate action.","Keep view, then explicit edit. No inline edit for live settings.","ro"],
 ["k",7,"Filters by app, module, name and status.","Keep them. Add a clear filters button with a clear name."]
 ]},
 {n:"Install locations", f:[
 ["b",2,"“Default” could mean clear filters or restore defaults.","“Clear filters”.","def"],
 ["b",5,"No check for duplicate location or airport codes.","Real-time duplicate check: “This code already exists.”","dup"],
 ["b",10,"The address field shows no length or format rules.","Helper text and a character limit.","rule"],
 ["b",5,"Deactivating a location may break gates that use it. No warning.","Show the impact (“6 gates use this location”) and confirm.","imp"],
 ["b",1,"No feedback after save.","Success or error, and the table updates.","fb"],
 ["k",5,"Read-only list, explicit edit.","Keep it. No inline edit for master data.","ro"],
 ["k",7,"Filters by code, TH/EN name, airport and status.","Keep them."]
 ]},
 {n:"Zones", f:[
 ["b",2,"“Default” could mean clear filters or restore defaults.","“Clear filters”.","def"],
 ["b",5,"No check for duplicate zone codes or names within a location.","Validate before save: “A1 already exists.”","dup"],
 ["b",2,"Picking a location gives no context about it.","Show code and name together: “BKK — Suvarnabhumi”."],
 ["b",5,"Deactivating a zone may affect gates and settings that use it.","Show dependencies (“6 gates use this zone”) and confirm.","imp"],
 ["b",1,"No feedback after save.","Toast, then refresh the row.","fb"],
 ["k",5,"Read-only list, explicit edit.","Keep it.","ro"],
 ["k",6,"Code, TH/EN name, location and status in one table.","Keep the key columns. Avoid adding secondary ones."]
 ]},
 {n:"Counters", f:[
 ["b",2,"“Default” does not say whether it clears the search.","“Clear filters”.","def"],
 ["b",5,"Location, zone and counter are linked, but dropdowns may not filter each other.","Pick location first, then show only its zones."],
 ["b",5,"No check for duplicate counter names in a zone.","Validate before save: “Counter 10-13 already exists in this zone.”","dup"],
 ["b",5,"The active toggle can switch a counter off with no impact check.","Show the impact and confirm.","imp"],
 ["k",5,"Read-only list, explicit edit.","Keep it.","ro"],
 ["k",7,"Filters by counter, zone, location and status.","Keep them. Add clear filters."]
 ]},
 {n:"Nationalities", f:[
 ["b",6,"Small status icons and colours in the table with no labels.","Icon plus text or tooltip. Headers that explain each column."],
 ["b",8,"The add form has many fields and checkboxes, especially document and face verification.","Progressive disclosure: show detail only when the related option is on.","dens"],
 ["b",5,"It is unclear which verification options depend on each other.","Disable or hide options that do not apply. Helper text for when each one runs."],
 ["b",5,"No check for a duplicate nationality code.","Real-time check: “GRC already exists.”","dup"],
 ["b",7,"A long detail page. Hard to find one setting.","Anchor links or collapsible sections."],
 ["b",5,"Changing verification rules affects passenger checks, with no warning.","Show current → new and the impact, then confirm.","imp"],
 ["b",1,"No feedback after save.","Success or error, then highlight what changed.","fb"],
 ["k",5,"Read-only list with “View details” before any edit.","Keep list, then detail, then edit.","ro"],
 ["k",7,"Search through a long list.","Keep it. Search by code and TH/EN name."]
 ]},
 {n:"Organisations", f:[
 ["b",2,"“Default” could mean clear search or restore data.","“Clear filters”.","def"],
 ["b",5,"No check for duplicate unit codes or names.","Real-time check: “CWW already exists.”","dup"],
 ["b",10,"Organisation type has no explanation of what each type means.","Helper text or tooltip for each type.","rule"],
 ["b",5,"Deactivating a unit may affect its users and rights.","Show “42 users belong to this unit” and confirm.","imp"],
 ["b",1,"No feedback after save.","Success or error, then refresh the row.","fb"],
 ["k",5,"Read-only list, explicit edit.","Keep it.","ro"],
 ["k",7,"Filters by code, name, type and status.","Keep them."]
 ]},
 {n:"Travel document types", f:[
 ["b",2,"“Default” could mean clear search or restore data.","“Clear filters”.","def"],
 ["b",5,"No check for duplicate type codes or names.","Real-time check. Disable save until fixed.","dup"],
 ["b",10,"No naming rule or length limit for TH/EN names.","Helper text with an example and the max length.","rule"],
 ["b",1,"No feedback after save.","Toast, then refresh the table.","fb"],
 ["k",5,"Read-only list, explicit edit.","Keep it.","ro"],
 ["k",7,"Filters by code, name and status.","Keep them."]
 ]},
 {n:"Checkpoint types", f:[
 ["b",2,"“Default” could mean clear search or restore data.","“Clear filters”.","def"],
 ["b",5,"No check for duplicate type codes or names.","Real-time check. Disable save until fixed.","dup"],
 ["b",10,"No naming rule or length limit for TH/EN names.","Helper text with an example and the max length.","rule"],
 ["b",1,"No feedback after save.","Toast, then refresh the table.","fb"],
 ["k",5,"Read-only list, explicit edit.","Keep it.","ro"],
 ["k",7,"Filters by code, name and status.","Keep them."]
 ]},
 {n:"Permit types", f:[
 ["b",2,"“Default” could mean reset search or restore data.","“Clear filters”.","def"],
 ["b",5,"No duplicate check on permit type codes.","Real-time check. Disable save until valid.","dup"],
 ["b",10,"Similar names (extension, re-entry, change of visa) are hard to tell apart for new staff.","A description or tooltip for each type."],
 ["b",5,"Deactivating a permit type may break flows that use it.","Check dependencies and confirm.","imp"],
 ["b",1,"No feedback after save.","Success or error, then refresh.","fb"],
 ["k",5,"Read-only list, explicit edit.","Keep it.","ro"],
 ["k",7,"Filters by code, TH/EN name and status.","Keep them."]
 ]},
 {n:"Travel types", f:[
 ["b",2,"“Default” could mean clear search or another reset.","“Clear filters”.","def"],
 ["b",4,"English names are inconsistent: Arrival, Departures, Off load.","One glossary: Arrival, Departure, Offload."],
 ["b",5,"Nothing stops adding “Arrival” twice.","Check both TH and EN names. Disable save on duplicates.","dup"],
 ["b",10,"No visible code. If a name changes, it is unclear what the system keys on.","Show the internal code, or add a stable unique ID."],
 ["b",5,"Deactivating a travel type may affect gates, reports and settings.","Show “Used by X settings” and confirm.","imp"],
 ["b",1,"No feedback after save.","Success or error, then refresh.","fb"],
 ["k",5,"Read-only list, explicit edit.","Keep it.","ro"],
 ["k",7,"Filters by TH/EN name and status.","Keep them. Allow partial matches."]
 ]},
 {n:"Visa types", f:[
 ["b",2,"“Default” could mean reset search or restore defaults.","“Clear filters”.","def"],
 ["b",5,"No check for duplicate visa codes or names.","Real-time check. Disable save until valid.","dup"],
 ["b",5,"The days field drives visa rules but has no range or unit.","“Days (days)” with min, max and numeric validation.","rule"],
 ["b",10,"Specialist visa names, long English labels, no description.","A note or tooltip for complex visa types."],
 ["b",5,"Deactivating a visa type may affect rules that use it.","Show “Used in X conditions” and confirm.","imp"],
 ["b",1,"No feedback after save.","Success or error, then refresh.","fb"],
 ["k",5,"Read-only list, explicit edit.","Keep it.","ro"],
 ["k",7,"Filters by code, TH/EN name and status.","Keep them. Add clear filters."]
 ]},
 {n:"Nationality–visa mapping", f:[
 ["b",1,"The pick-list dialog is long. After picking several, there is no count.","“5 selected”, kept across search and pages."],
 ["b",7,"To check what was picked, staff reopen the dialog.","Show picks as chips or a table on the edit page, with add and remove."],
 ["b",5,"Nothing stops adding a nationality or visa type twice.","Disable items already picked.","dup"],
 ["b",5,"Attachment rules (type, size) are not visible before choosing a file.","PDF, JPG, PNG, max X MB next to the upload area.","rule"],
 ["b",5,"No change summary before saving edits across several parts.","“+3 nationalities, −1, +2 visas, 1 file replaced” before save."],
 ["b",1,"No feedback after save.","Success or error, then back to detail with the latest data.","fb"],
 ["k",5,"Detail before edit lets staff check current values first.","Keep list, detail, edit.","ro"],
 ["k",3,"Edit is explicit, and cancel returns without changes.","Keep it."],
 ["k",6,"Edit is split into main, nationalities, visas and attachments.","Keep the same sections in view and edit."],
 ["k",6,"Picking from a list means no codes to remember.","Keep it. Show code, TH and EN together."]
 ]},
 {n:"Airports", f:[
 ["b",2,"“Default” in search: clear filters or another reset?","“Clear filters”.","def"],
 ["b",10,"IATA, ICAO and airport ID fields show no format or example.","“IATA: 3 letters, e.g. BKK. ICAO: 4 letters, e.g. VTBS.”","rule"],
 ["b",5,"No check for duplicate airport, IATA or ICAO codes.","Real-time duplicate check.","dup"],
 ["b",5,"Latitude, longitude and elevation have no range or unit.","−90 to 90, −180 to 180, unit next to elevation.","rule"],
 ["b",5,"Country, postal code and location are separate free fields that can contradict each other.","Dependent fields: country first, then city and postal code."],
 ["b",1,"No feedback after save.","Success or error, then open the new airport.","fb"],
 ["k",7,"Filters by airport, country and type.","Keep them. Search by name, IATA and ICAO."],
 ["k",6,"Code, IATA, name, city and country in the table.","Keep key columns before secondary ones."],
 ["k",7,"80,000+ rows handled with pagination and page size.","Keep it. Add sort by code, name, country."],
 ["k",6,"The add form is split into general and location sections.","Keep the same order in detail and edit."]
 ]},
 {n:"Event rules", f:[
 ["b",6,"“Add event” opens a long list of event types (Visa Run, In-Out, Visa Exemption, Yellow Fever…).","Group types by category with a short description."],
 ["b",4,"Event types are in English while the UI is in Thai.","One glossary: “ไข้เหลือง (Yellow Fever)”."],
 ["b",5,"Near-identical names: In-Out, In-Out Calendar Year, In-Out-Frequency.","A description under each type before create."],
 ["b",1,"No sign whether an event is scheduled, active or expired.","A derived status with its effective dates."],
 ["b",8,"Detail spans nationalities, gates, visas and files, with no scope summary on top.","A summary card: 5 nationalities · 8 gates · 3 visa types · active until 2050."],
 ["b",5,"Editing an event can affect many passengers and gates, with no warning.","Show current → new and the scope, then confirm.","imp"],
 ["b",2,"“Default” in search is unclear.","“Clear filters”.","def"],
 ["k",7,"Search by event name or group.","Keep it. Add status and date filters."],
 ["k",1,"Status shown as text and colour.","Keep it. Never colour alone."],
 ["k",5,"Detail is read-only with a separate Edit button.","Keep list, detail, edit.","ro"],
 ["k",6,"Detail is split into general, nationalities, visas and attachments.","Keep the same order in create and edit."]
 ]}
]},
{m:"Gate software", s:[
 {n:"Software status", f:[
 ["b",7,"A long list. Lots of scrolling to find one item.","Sharper filters, sort, favourites, page size.","dens"],
 ["b",1,"The pick dialog has many checkboxes and no selected count.","“8 selected”, kept across search and pages."],
 ["b",5,"Many rows with a delete action each. Easy to delete the wrong one.","Row highlight, tooltips, confirm when the impact is high."],
 ["b",5,"No guard against adding an item that already exists.","Disable picked items.","dup"],
 ["b",7,"Save sits at the end of a long edit page.","Sticky save and cancel bar."],
 ["b",5,"No summary of what changed before saving.","“Added 5, removed 2, edited 1” before save."],
 ["b",5,"Leaving edit mode does not warn about unsaved changes.","Warn before leaving edit mode.","uns"],
 ["b",1,"No clear feedback that the change was applied.","Success or error, then highlight the change on detail.","fb"],
 ["k",5,"List to read-only detail before edit.","Keep it.","ro"],
 ["k",6,"Detail split into sections.","Keep the same order in view and edit."],
 ["k",3,"Related edits open in a dialog without leaving the page.","Keep it. Cancel never touches saved data."],
 ["k",6,"Linked items shown as a table.","Keep it with name, code, status and relation."],
 ["k",4,"List, detail and dialog use the same building blocks.","Keep buttons, tables and dialogs consistent."]
 ]},
 {n:"Software packages", f:[
 ["b",2,"“Default” could mean reset filters or something else.","“Clear filters”.","def"],
 ["b",5,"ZIP only, but no max size, structure or naming rule shown.","Rules under the drop zone, with an example file name.","rule"],
 ["b",5,"No check that the version matches the app or is not a duplicate.","Duplicate check (“1.5.6 already exists”) and version format.","dup"],
 ["b",5,"No package check (checksum, signature) before it enters the system.","File valid, checksum verified, signature valid, then enable upload."],
 ["b",1,"After picking a file, no summary of what is being uploaded.","“abc-1.5.7.zip · 85 MB · v1.5.7 · AutomateBorderControl”."],
 ["b",5,"A new version can affect live gates, but there is no confirm step.","Show app, version, file and impact, then confirm.","conf"],
 ["b",1,"No progress for large uploads. Staff cannot tell if it is stuck.","Progress, validating state, and block double submit."],
 ["b",9,"No recovery path when an upload fails.","Say why and what to do: “Checksum failed, upload again.”"],
 ["k",6,"App, version, status, date and notes in one table.","Keep it. Add file and checksum if needed."],
 ["k",1,"“Ready” status in text and colour.","Keep it. Define uploading, validating, ready, failed, retired."],
 ["k",7,"Filter by application.","Keep it. Add search by version."],
 ["k",2,"Drag and drop with “ZIP supported”.","Keep it. Show the file name after picking."],
 ["k",10,"A notes field for release notes.","Keep it. Label it “Release notes”."]
 ]}
]},
{m:"Other", s:[{n:"Resend to Biometrics", f:[
 ["b",5,"Start and end dates are separate, so end can come before start.","A date range picker, or validate start ≤ end."],
 ["b",2,"“Default” could mean reset dates or something else.","“Clear filters”.","def"],
 ["b",5,"Key JSON rules are hidden in a modal. Staff upload first and hit errors later.","Put the 2–3 key rules under the drop zone.","rule"],
 ["b",1,"“JSON not imported” and a disabled resend button are not visibly linked.","A status badge, and “Resend after import” under the button."],
 ["b",6,"Row checkboxes, but no visible bulk action.","“Resend selected (X)”, or remove the checkboxes."],
 ["b",5,"No preview of which transaction a JSON file maps to.","File → transaction ID → validation result, before import."],
 ["b",1,"No status through upload, validate, import, resend.","Step status with progress."],
 ["b",5,"Resend pushes data to an external system with no review step.","“Resending 6 records”, then confirm.","conf"],
 ["b",9,"If resend fails again, no reason or next step per row.","Row-level reason (FAC missing, JSON invalid, timeout) and the next action."],
 ["k",7,"A date range narrows the failed records.","Keep it. Add today and last 7 days."],
 ["k",5,"The upload area states JSON or ZIP and the limits.","Keep the rules near the drop zone."],
 ["k",10,"A “Usage rules” button explains the JSON steps and common problems.","Keep it. Link to it when validation fails."]
]}]}
]};
