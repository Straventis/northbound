# Platform mappings

Tutorial content lives once under `subjects/`. A platform folder stores only the label and listing information needed to map those canonical subjects to a marketplace. Do not fork lesson text for Wyzant, Superprof, Varsity Tutors, The Homeschool Mom directory, or Tutor.com.

When adding a platform, copy `_template/subject-map.json`, then map each available listing to the matching `subject_id` from `data/subjects.json`. Leave unsupported or unverified subjects out of that platform's map. Record platform-specific profile copy in its listing notes, but link back to the canonical tutorial source.

`candidates.json` records platforms the tutor is considering. A candidate entry is only a planning note; it does not assert that the tutor has registered or that any subject has been accepted there.

## Privacy

Do not store student names, contact information, messages, account credentials, or private platform data in this repository. Keep only public subject labels, reusable teaching material, and non-sensitive listing links.
