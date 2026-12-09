# Change Log

## v11.1.0

### Accessibility

- Added a landing page, shown by default after signing in instead of the Search page. Previous behaviour can be restored by setting the `index` configuration option to `'/search'`
- The CollectionSpace logo is now always displayed and links to the landing page, and a logo configured with the `logo` option is displayed next to it as an institutional logo, with alternative text from the new `logo.institutionTitle` message and an optional link set with the new `logoLink` option (Criteria 1.1.1, 2.4.4)
- Added a visually hidden legend to the quick search fieldset, and field groups without a legend are no longer rendered as fieldsets, resolving fieldset missing legend accessibility errors (Criteria 1.3.1, 2.4.6, 3.3.2)
- Removed redundant title attributes from search result table cells and column headers, and gave workflow state icons a title distinct from their alt text
- On record pages opened from a search result, the Previous and Next links in the title bar are no longer shown greyed out on the first and last result. They are now omitted instead, fixing a color contrast accessibility error (Criteria 1.4.3)
- Resolved empty heading issue on the title bar of new, unsaved records (Criteria 1.3.1)
- On the Roles and Users administration pages
  - the permission radio buttons are now drawn with a dark border instead of light grey, fixing a color contrast accessibility error (Criteria 1.4.3)
  - the Permissions and Roles field labels are now rendered as fieldset legends associated with their radio buttons and checkboxes, fixing orphaned form label errors (Criteria 1.3.1, 3.3.2)
  - the record list title (e.g. "Roles: 12") is now a level 2 heading, fixing a skipped heading level error (Criteria 1.3.1)
- On the Roles administration page 
  - the hidden text labels of the permission radio buttons are no longer rendered at a 1px font size, fixing very small text alerts (Criteria 1.4.4)
  - the hidden text input that prevented enter from submitting the role form has been removed, fixing a missing form label error (Criteria 3.3.2); the record editor now prevents form submission itself
  - the permissions grid is now a data table with a row header for each record type and a column header for each permission level, and each row's radio buttons form a single group, so screen readers announce which record type and level a radio button controls (Criteria 1.3.1)
- In the Hierarchy section of authority records, the Narrower field label is now rendered as the legend of the repeating field and each narrower input is associated with it, fixing missing form label errors (Criteria 3.3.2)
- Add missing aria-label to icon only buttons (Criteria 1.1.1)
- On the Advanced Search, Recent Activity, and Tools pages, section titles are now level 2 headings, fixing skipped heading level errors (Criteria 1.3.1)
- When navigating between pages, focus now moves to the page heading once it has loaded, so screen readers announce the new page, and page content is now wrapped in a main landmark (Criteria 2.4.3, 4.1.3)
- Rows in search result and record list tables are no longer all described as "selected" to screen readers; in tables with a checkbox column, the selection state of each row is now exposed with aria-selected instead (Criteria 4.1.2)
- Pages now reflow instead of overflowing or overlapping at narrow viewport widths and high zoom levels (Criteria 1.4.10)
- Record, search result, dashboard and administration pages now stack the sidebar or list below the main content at viewport widths up to 1024px, search result grid cards and full detail items reflow, and the tables in the record sidebar and on the dashboard and administration pages keep their column headers readable, so content no longer overlaps or is cut off at 200% and 400% zoom (Criteria 1.4.4, 1.4.10)
- Update minimum inputHeight so all input targets are at least 24x24 px (Criteria 2.5.8)
- Add sort icon and aria-sort to Search Result tables
- In Search Result tables, rows are no longer links or clickable. The primary column value is now a link or a button, so screen readers announce the action (Criteria 4.1.2)
- On the Tools and Administration pages, the tabs now have tab roles with aria-selected, and the record list item that is open in the editor is marked with aria-current, so screen readers announce that a tab or item selection took effect without focus moving (Criteria 4.1.2)
- Improved contrast for SVG buttons in Media Viewer, headers in the Notification display, and text in the Advanced Search form (Criteria 1.4.3)
- Remove redundant links from the grid and full detail search result views (Criteria 2.4.4)

## v11.0.1

### Bug Fixes

- Fix checkboxes not responding to mouse clicks, e.g. "Require single sign-on" on the user form (cspace-input 2.3.1).

## v11.0.0

### Non-Breaking Changes

- Media Priority
  - On the record editor for Objects a new Media Priority sidebar panel has been added 
  - The panel lists all related Media Handling records and lets the user reorder them
  - The order drives:
    - The order of images in the media snapshot gallery in cspace-ui (prioritized media first, un-prioritized media appended in the default sort order)
    - The search-result thumbnail and detail-view image gallery in the public browser
- On the record editor for Acquisitions, the Price Information fields are now displayed in a collapsible panel, collapsed by default.
- New Advanced Search form
  - Pinned queries feature is introduced. Users are able to pin advanced search query parameters with a name and description, re-run them later, and delete them, all from the Advanced Search page. Queries are stored locally, so they are available only from the same device + browser combination.
- On the password reset form, password requirements can now be passed from the services backend
  - Initial validators exist for maximum length (with a default of 72 characters), minimum length (with a default of 8 characters), lowercase, uppercase, digit, and special character requirements
- In autocomplete fields, the dropdown now shows "Continue typing to narrow results" instead of a match count when more terms match than the server returns.
- On the Object Search Results, separate Object Names and Controlled Object Names using a forward slash

### New Fields

- On the record editor for Objects
  - The Home Location repeating group of fields `homeLocationGroupList/homeLocationGroup` has been added
  - The Media Priority repeating field `mediaPriorityList/mediaPriority` has been added
- On the record editor for Acquisitions
  - The Alternative Identifier repeating group of fields `alternativeIdentifierGroupList/alternativeIdentifierGroup` has been added

### Accessibility

- Resolved text contrast issue in Administration and Tools sections (Criteria 1.4.3).
- Resolved orphaned/missing form labels issue (Criteria 3.3.2).
- Resolved very low contrast buttons issue (Criteria 1.4.3).

### Bug Fixes

- When viewing related records, sorting on complex fields is now disabled. These searches use CMIS, which can only sort on simple fields, and would otherwise return an error.

## v10.2.1

### Bug Fixes

- Fix urned Responsible Department value shown in the full detail view of search results.

## v10.2.0

### Breaking Changes

- Search now uses a new search API supported in CollectionSpace v8.3. If this version of cspace-ui is used with an older CollectionSpace server, users will not be able to get search results.

### Non-Breaking Changes

- Search Results
  - Create alternate views of search results that a user can toggle between depending on needs for the given query.
    - User can view search results in table format.
    - User can view search results in grid (image-centric) format.
    - User can view search results in detail format.
    - User can sort the results.
- New Advanced Search form
  - A new search form with simpler layout is available along the classic one.
  - Add "is not blank/is blank" operators to structured date fields.
  - Add "contain/match" operators to authority fields.
- Rename "MyCollectionSpace" to "Recent Activity".
- Fix performance issue when relating m:n records.
- Enabled Hot Module Replacement for faster development.
- Add 'repatriation preparation' to the movement static term list `moveReasons`

### New Fields 

- On the record editor for Objects
  - The Controlled Content Place repeating field `controlledContentPlaces/controlledContentPlace` has been added
- On the record editor for Acquisition
  - The Acquisition description free text field `acquisitionDescription` has been added
  - The Parties Involved repeating group `partiesInvolvedGroupList/partiesInvolvedGroup` has been added
- On the record editor for Consultation
  - The repeating field `consultationOutcomes/consultationOutcome` has been added
- On the record editor for Deaccession
  - The Parties Involved repeating group `partiesInvolvedGroupList/partiesInvolvedGroup` has been added

### Accessibility

- Display alt text with thumbnail images (Criteria 1.1.1).
- Add link to User Manual in Footer (Criteria 3.2.6).
- ARIA/WCAG updates for search table.
- Fix Contrast for Selected Page in search results paginator (Criteria 1.4.3)
- Add H1 tag to the Login Screen (Criteria 1.3.1)
- Display alt text and title with images of image gallery (Criteria 1.1.1)

### Bug Fixes

- Fix report invocation failure when some number of records over 190 are selected.
- Fix placeholders displayed in error message when user does not have permission to create relationships.

**Full Changelog**: [`v10.1.0...v10.2.0`](https://github.com/collectionspace/cspace-ui.js/compare/v10.1.0-rc.0...release-10.2.0-rc2.0)

## v10.1.0

v10.1.0 adds support for CollectionSpace 8.2.

### New Fields

A free text `note` field has been added to the following procedures:
- Object Exit
- Held-In-Trust
- NAGPRA Inventory
- Summary Documentation

A controlled repeating field `objectProductionAgent` has been added to CollectionObject

### Non-Breaking Changes

Improve form validation for role description and role name

### Bug Fixes

- Remove TermPickerInput views from Vocabulary Used By panel
- Add `documentation` to status group label
- Fix typo in label id for `publishedRelatedLinkGroup` in CollectionObject

**Full Changelog**: [`v10.0.2...v10.1.0`](https://github.com/collectionspace/cspace-ui.js/compare/v10.0.2...v10.1.0)

## V10.0.2

- Fix document names typos in Deaccession and Duty of Care

## V10.0.1

- Fix bug when logging in without read permissions to the service groups endpoint
- Fix typos in label ids

## v10.0.0

v10.0.0 adds support for CollectionSpace 8.1. It can not be used with earlier versions.

### New Procedures

Support for the following procedures has been added:
  - Consultation
  - Deaccession
  - Duty of Care
  - NAGPRA Inventory
  - Restricted Media Handling
  - Repatriation Request
  - Summary Documentation

### Legacy Procedures

The Object Exit procedure has been revamped, and the old Object Exit is now considered legacy.

### Non-Breaking Changes

- `ethculture` has been relabeled to Cultural Group
- `archculture` has been relabeled to Archaeological Culture

### Breaking Changes

- On the Create New page:
  - Procedures are now grouped by their tags defined by the CollectionSpace server.

- On the record editor for Object records:
  - The Published Related Link field group (`publishedRelatedLinkGroupList/publishedRelatedLinkGroup`) has been added. Values entered in these fields will not be saved with an older CollectionSpace server.
  - The field Object count unit (`objectCountUnit`) has been added to the Object Count group list. Values entered in this field will not be saved with an older CollectionSpace server.

### Bug Fixes

- Sorting for Chronology authority searches on Display name and Term status have been fixed.
- The message ID for the field `conditionGroupList/conditionGroup` in the Storage Location authority has been fixed.
- The namespace for the accounts common has been fixed.

## v9.0.0

v9.0.0 adds support for CollectionSpace 8.0. It can not be used with earlier versions.

### Breaking Changes

- Sign in now uses the OAuth 2 authorization code grant, supported in CollectionSpace 8. If this version of cspace-ui is used with an older CollectionSpace server, users will not be able to sign in.

- On the record editor form for Object records:
  - The number of objects field (`numberOfObjects`) has been replaced with the repeating object count group (`objectCountGroupList/objectCountGroup`). If this version of cspace-ui is used with an older CollectionSpace server, values entered in the repeating group will not be saved.
  - The field collection place field (`fieldCollectionPlace`) has been replaced with the repeating field collection places (`fieldCollectionPlaces/fieldCollectionPlace`). If this version of cspace-ui is used with an older CollectionSpace server, values entered in the repeating field will not be saved.

- On the record editor form for Chronology records:
  - Various associated authority fields have been added, in the Associated Authorities panel. If this version of cspace-ui is used with an older CollectionSpace server, values entered in these fields will not be saved.

- On the record editor form for Organization records:
  - The Name Note field (`nameNote`) has been added. If this version of cspace-ui is used with an older CollectionSpace server, values entered in this field will not be saved.

- On the record editor form for Person records:
  - Various associated authority fields have been added, in the Associated Authorities panel. If this version of cspace-ui is used with an older CollectionSpace server, values entered in these fields will not be saved.

- On the record editor form for Place records:
  - Various associated authority fields have been added, in the Associated Authorities panel. If this version of cspace-ui is used with an older CollectionSpace server, values entered in these fields will not be saved.

## v8.0.0

v8.0.0 adds support for CollectionSpace 7.2.

### Breaking Changes

The record editor form for Object records now includes the following new fields, added in CollectionSpace 7.2. To use this version of cspace-ui with an older CollectionSpace server, these fields should be hidden; otherwise, any values entered will not be saved.

- Description Level (`descriptionLevel`)
- Apparel Size (`apparelSizes/apparelSize`)
- Production Era (`objectProductionEras/objectProductionEra`)
- Content controlled event or period/era (`contentEvents/contentEvent`)
- Associated controlled event or period/era (`assocEvents/assocEvent`)
- Field Collection Site (`fieldCollectionSites/fieldCollectionSite`)

## v7.0.0

v7.0.0 adds support for CollectionSpace 7.1.

### Breaking Changes

- Object record:
  - Fields for time-based media have been added. These fields exist in CollectionSpace 7.1, but not in prior versions of CollectionSpace. To use this version of cspace-ui with an older version of the CollectionSpace server, the new fields should be hidden; otherwise, any values entered will not be saved.
  - Fields for copyright information have been added. These fields exist in CollectionSpace 7.1, but not in prior versions of CollectionSpace. To use this version of cspace-ui with an older version of the CollectionSpace server, the new fields should be hidden; otherwise, any values entered will not be saved.

## v6.0.0

v6.0.0 adds support for CollectionSpace 7.0.

### Breaking Changes

- Exhibition record:
  - A new field, `publishTo`, has been added to the record editor form for exhibition records. This field exists in CollectionSpace 7, but not in prior versions of CollectionSpace. To use this version of cspace-ui with an older version of the CollectionSpace server, this new field should be hidden; otherwise, any value entered will not be saved.

- Media record:
  - A new field, `altText`, has been added to the record editor form for media records. This field exists in CollectionSpace 7, but not in prior versions of CollectionSpace. To use this version of cspace-ui with an older version of the CollectionSpace server, this new field should be hidden; otherwise, any value entered will not be saved.

- The format of column names in exported CSV files has changed. For fields that are controlled by authorities, the column name now always includes both the authority and vocabulary name, in addition to the field name. Previously, the column name only included the authority name, if the field was controlled by more than one authority. For example, on the Object record, the Content Organization field was previously exported to the column `contentOrganization`, but it is now exported to the columns `contentOrganizationOrganizationLocal` and `contentOrganizationOrganizationUlan`.

## v5.0.0

v5.0.0 adds support for CollectionSpace 6.1.

### Breaking Changes

- An Export button now appears on search results. This feature requires CollectionSpace 6.1. If this version of the UI is used with an older version of the CollectionSpace server, attempting to export search results will result in an error.

- Object record:
  - A new field, `namedCollections/namedCollection`, has been added to the record editor form. This field exists in CollectionSpace 6.1, but not in prior versions of CollectionSpace. To use this version of cspace-ui with an older version of the CollectionSpace server, this new field should be hidden; otherwise, any value entered will not be saved.

## v4.0.0

v4.0.0 adds support for CollectionSpace 6.0.

### Breaking Changes

- All fields may now be searched using advanced search. Any new fields you've added in your configuration should have `fullName` and/or `groupName` messages configured, when necessary. See the [configuration documentation](./docs/configuration/FieldConfiguration.md#messages) and [style guide](./docs/style) for usage of these messages. Ensure that any fields you've added are displayed as you expect in advanced search.

- Many fields now have `fullName` and/or `groupName` messages configured, when they did not previously. If you are relabeling a field in your configuration by overriding its `name` message, you should now also override the `fullName` and `groupName` messages, if present. Otherwise, the field will not be relabeled in advanced search. Consult the [messages reference](./docs/configuration/messages.js) or the source code for the record type to see if a `fullName` or `groupName` is present.

- Acquisition record:
  - The message IDs of the labels for the field `approvalGroupList/approvalGroup/approvalGroup` have changed. They are now `field.acquisitions_common.approvalGroup.approvalGroup.fullName` and `field.acquisitions_common.approvalGroup.approvalGroup.name`. If you have customized these labels using the previous message IDs (`field.acquisitions_common.approvalGroup.fullName` and `field.approvalGroupField.approvalGroup.name`, respectively), update your configuration to use the new IDs. (Note that `approvalGroup` intentionally appears twice in the new IDs.)
  - The message IDs of the labels for the field `acquisitionFundingList/acquisitionFunding/acquisitionFundingSourceProvisos` have changed. They are now `field.acquisitions_common.acquisitionFundingSourceProvisos.fullName` and `field.acquisitions_common.acquisitionFundingSourceProvisos.name`. If you have customized these labels using the previous message IDs (`field.acquistions_common.acquisitionFundingSourceProvisos.fullName` and `field.acquistions_common.acquisitionFundingSourceProvisos.name`, respectively), update your configuration to use the new IDs. The previous IDs contained typos.

- Contact record:
  - The message ID of the label for the field `webAddressGroupList/webAddressGroup/webAddressType` has changed. It is now `field.contacts_common.webAddressType.name`. If you have customized this label using the previous message ID (`field.contacts_common.webAddressTypeType.name`), update your configuration to use the new ID. The previous ID contained a typo.

- Intake record:
  - The field `currentOwner` has been replaced with the repeating field `currentOwners/currentOwner`. If you've changed the configuration of `currentOwner`, move that configuration under `currentOwners`. If you've overridden any form templates, replace `currentOwner` with `currentOwners/currentOwner` in any templates in which it appears. If you've customized the advanced search form, and `currentOwners` is present, replace it with `currentOwners/currentOwner`.
  - The fields `depositor` and `depositorsRequirements` have been moved into the repeating group `depositorGroupList/depositorGroup`. If you've changed the configuration of either of those fields, move that configuration under `depositorGroupList/depositorGroup`. If you've overridden any form templates, move the `depositor` and `depositorsRequirements` fields under `depositorGroupList/depositorGroup`. If you've customized the advanced search form, and `depositor` or `depositorsRequirements` is present, replace it with the corresponding field under `depositorGroupList/depositorGroup`.
  - The message IDs of the labels for the field `approvalGroupList/approvalGroup/approvalGroup` have changed. They are now `field.intakes_common.approvalGroup.approvalGroup.fullName` and `field.intakes_common.approvalGroup.approvalGroup.name`. If you have customized these labels using the previous message IDs (`field.intakes_common.approvalGroup.fullName` and `field.approvalGroupField.approvalGroup.name`, respectively), update your configuration to use the new IDs. (Note that `approvalGroup` intentionally appears twice in the new IDs.)
  - The message IDs of the labels for the field `depositorGroupList/depositorGroup/depositorsRequirements` have changed. They are now `field.intakes_common.depositorsRequirements.fullName` and `field.intakes_common.depositorsRequirements.name`. If you have customized these labels using the previous message IDs (`field.intakes_common.despositorsRequirements.fullName` and `field.intakes_common.despositorsRequirements.name`, respectively), update your configuration to use the new IDs. The previous IDs contained typos.

- Media record:
  - A new field, `publishToList/publishTo`, has been added to the record editor form. This field exists in CollectionSpace 6.0, but not in prior versions of CollectionSpace. To use this version of cspace-ui with an older version of the CollectionSpace server, this new field should be hidden; otherwise, any value entered will not be saved.

- Organization record:
  - The field `contactName` has been moved from `contactNames` into the repeating group `contactGroupList/contactGroup`, and `contactNames` has been removed. If you've changed the configuration of `contactName`, move that configuration under the `contactGroupList/contactGroup` path. If you've overridden any form templates, move the `contactName` field under `contactGroupList/contactGroup`, and remove `contactNames`. If you've customized the advanced search form, and `contactNames/contactName` is present, replace it with `contactGroupList/contactGroup/contactName`.

- Person record:
  - The message IDs of the labels for the field `personTermGroupList/personTermGroup/foreName` have changed. They are now `field.persons_common.foreName.fullName` and `field.persons_common.foreName.name`. If you have customized these labels using the previous message IDs (`field.persons_common.forename.fullName` and `field.persons_common.forename.name`, respectively), update your configuration to use the new IDs. Note the uppercase "N" in "foreName" in the new IDs.
  - The message IDs of the labels for the field `personTermGroupList/personTermGroup/surName` have changed. They are now `field.persons_common.surName.fullName` and `field.persons_common.surName.name`. If you have customized these labels using the previous message IDs (`field.persons_common.surname.fullName` and `field.persons_common.surname.name`, respectively), update your configuration to use the new IDs. Note the uppercase "N" in "surName" in the new IDs.

- Use of collections record:
  - The record editor form has been updated to display new fields that were added in 6.0, and to hide fields that were migrated into new fields. To use this version of cspace-ui with an older version of the CollectionSpace server, the use of collections form should be replaced with one from a prior version of cspace-ui that is compatible with that version of the server.

## v3.0.0

v3.0.0 adds support for CollectionSpace 5.2.

### Breaking Changes

- On the Roles and Permissions tab of the Administration screen, roles may now be sorted by display name. This requires API support from the CollectionSpace server that is present in CollectionSpace 5.2, but not in prior versions of CollectionSpace. If this version of cspace-ui is used with an older version of the CollectionSpace server, attempting to sort roles by display name will cause an error.
- A new field, `fieldCollectionFeature`, has been added to the record editor form for object records. This field exists in CollectionSpace 5.2, but not in prior versions of CollectionSpace. To use this version of cspace-ui with an older version of the CollectionSpace server, this new field should be hidden; otherwise, any value entered will not be saved.

## v2.0.0

v2.0.0 adds support for CollectionSpace 5.1.

### Breaking Changes

New fields have been added to the record editor forms for following record types: group, intake, loan in, loan out, and object exit. These fields exist in CollectionSpace 5.1, but not in prior versions of CollectionSpace. To use this version of cspace-ui with an older version of the CollectionSpace server, these new fields should be hidden; otherwise, any values entered will not be saved. The following fields are new:

#### group
- `groupEarliestSingleDate`
- `groupLatestDate`

#### intake
- `approvalGroupList` and descendants

#### loan in
- `loanGroup` (in `loanStatusGroupList/loanStatusGroup`)
- `loanIndividual` (in `loanStatusGroupList/loanStatusGroup`)

#### loan out
- `loanGroup` (in `loanStatusGroupList/loanStatusGroup`)
- `loanIndividual` (in `loanStatusGroupList/loanStatusGroup`)

#### object exit
- `deaccessionApprovalIndividual` (in `deacApprovalGroupList/deacApprovalGroup`)
- `deaccessionApprovalNote` (in `deacApprovalGroupList/deacApprovalGroup`)
