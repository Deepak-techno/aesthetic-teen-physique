# Aesthetic Teen Physique

## Current State
Full-stack fitness site with: Hero, AestheticPhysique, Workouts, Nutrition, Progress, Inspiration, AestheticMindset, Dashboard sections. Uses localStorage for streak, ticks, and progress data. Dark/light mode toggle. Streak auto-resets, workouts auto-complete streak, exercise ticks auto-reset at midnight.

## Requested Changes (Diff)

### Add
- **MindsetJournalSection**: A daily reflection journal section where teens can write short entries. Features:
  - Date-stamped entries saved to localStorage
  - Text area for daily reflection (prompted with questions like "What did you do today?", "How do you feel?", "What are you grateful for?")
  - List of past entries shown in a clean timeline/card format
  - Motivational prompt rotated daily
  - Entry count stat ("14 reflections written")
  - Ability to delete individual entries

### Modify
- App.tsx: Add MindsetJournalSection after AestheticMindsetSection
- Navigation: Add "Journal" nav link

### Remove
- Nothing

## Implementation Plan
1. Create `MindsetJournalSection.tsx` component with:
   - Daily prompts array (7 prompts rotating by day of week)
   - Textarea input + "Save Entry" button
   - Past entries rendered as timeline cards with date, prompt context, and delete button
   - Entry count display
   - Smooth fade/slide animations
   - All data persisted to localStorage key `atp_journal_entries`
2. Update App.tsx to import and render MindsetJournalSection
3. Update Navigation.tsx to include Journal anchor link
