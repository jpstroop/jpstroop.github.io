---
layout: ../../../layouts/Guide.astro
title: "Molding Profile Designer: Help and About"
tool:
  name: Molding Profile Designer
  href: /dtaw/moldings/
anchors:
  - about
  - using
  - editing
  - drawing
  - profiles
  - cannot-cut
  - wall
  - groove
  - feather-edge
  - cases
  - two-quirks
  - raised-quirk
  - quirk-by-cove
  - bead-without-quirk
  - sources
---

## About {#about}

The Molding Profile Designer is for working out molding profiles to cut with hand planes. Build a profile from the thirteen elements in the palette, set each one’s size and step, and print a full-size template to work to.

It names and codes each profile by John Whelan’s systematic naming, from *The Wooden Plane* (1993, appendix 2). Page numbers here are to that book unless another source is named. The sources are listed at the end.

## Use {#using}

### Editing {#editing}

- Add an element by dragging it onto the profile or the sequence, or by clicking or tapping it in the palette, which puts it after the selected element.
- With a finger, hold an element in the palette for a moment, then drag it.
- Drag an element to pick it up. A blue line shows where it will go. Let go over the profile or the sequence to place it; let go anywhere else, or press Escape, to leave it.
- Drag the round step handle, left of the selected element, up or down to raise or drop it, or use its Step slider.
- The selected element has handles on the sides that move as it grows. Drag one out to enlarge it or in to shrink it. Dragging the corner keeps its proportions, as does holding Shift or ⌘ while dragging a side.
- An ovolo, cove, scotia or reverse ogee (unless it’s lying) has a Sweep slider. At 90° its curve runs to the vertical; lower it to stop the curve short. Moving the Sweep keeps the curve and changes the element’s size.
- On a one-sided profile, nothing rises above the board face. A handle or slider that reaches it stops and turns red. Adding, moving or removing an element, or making a profile one-sided, may lower a step to fit.
- With a finger, drag the round knobs outside the selected element to resize it or set its step, and drag inside it to move it.
- On a phone, the selected element’s card is under the drawing. The numbered buttons above it, such as 01 F, select another element, and Done goes back to the palette.
- Delete or Backspace removes the selected element; Escape deselects it. The remove button on an element’s card also takes it out; tap an empty spot to deselect it.
- Undo and Redo are in the profile tools, under the title, or beside Save on a phone. With a keyboard, undo with ⌘Z or Ctrl+Z, and redo with ⇧⌘Z or Ctrl+Y.
- On a two-sided profile, drops right of the middle go to the right side. Drop a symmetrical element (fillet, bead, astragal, flute or gothic bead) on the center line to make it the center element.
- A mirrored right side is edited through the left.

### Reading the drawing {#drawing}

- Dots: where one element ends and the next begins, so an astragal’s fillets show as part of it.
- Ring: a spot no plane can cut as drawn. The card of its element says what’s wrong, and [Why some shapes can’t be cut](#cannot-cut) explains why.
- Thin line: ties a label that moved up out of the way to its element.
- Purple dashed: the chord from the board edge to the face.
- Plain dashed: the board face.
- Dotted: the center line of a two-sided profile.
- Faint dashed: the corner the cut removed. The dot marks 0,0, where the board edge meets the face, which the grid counts from.

### Your profiles {#profiles}

- The file actions are in the profile tools. On a phone, Save is beside the profile’s name, and Menu holds the other file actions, along with Start from a code and Print template. Save saves your changes to the open profile. A dot beside the name means there are changes not yet saved, and New, Open, Delete and Start from a code ask before losing them.
- Turn on Autosave to save changes as you work, with no need to press Save.
- New asks for a name and starts an empty profile. A profile not yet saved is “Untitled”; its first Save asks for a name, offering its code.
- Save as saves a copy of the profile under a new name and opens it. The original keeps what it had when you last saved it.
- Click or tap the profile’s name, or use Rename, to rename it.
- Open lists your saved profiles, to open, download or delete one. Delete in the profile tools, or in Menu on a phone, deletes the open profile and goes back to the sample, untitled.
- Profiles stay on this device and browser. In Open, use Back up to keep a copy of them all in one file or move them to another computer, Restore… to bring them back, and Open file… to open a profile file.

## Why some shapes can’t be cut {#cannot-cut}

You can put elements in any order, at any size and step, so you can draw shapes no plane can cut. Each one is a place where the outline turns straight back on itself, where two vertical lines meet: at a step, a quirk’s wall, the board edge or the board face. That happens in three ways.

A ring on the drawing marks a spot where both lines are straight walls: a wall with no wood in it, or a groove with no width. The card of its element says which. Where one of the two is a curve, there’s no ring, since those spots are common and usually cut close to the drawing. Nothing is blocked: a profile is often wrong partway through, and the ring goes as soon as a change fixes it.

The drawings below use the starting sizes unless they say otherwise. They show each problem, not any historical molding.

### A wall with no wood in it {#wall}

![Drawing of FQdF](../../../figures/moldings/wall.svg)

The outline goes straight up, then straight back down the same line. There’s no wood between the two walls, so the plane cuts one groove where the drawing shows a wall. Here the fillet on the edge side of the quirk is dropped, so the step up from it stands on the quirk’s wall down.

*This is our own reasoning, not Whelan’s.* {.basis}

### A groove with no width {#groove}

![Drawing of FQF, with the quirk’s bottom width at 0″](../../../figures/moldings/groove.svg)

The outline goes straight down, then straight back up, with no width between. No iron is that thin, so no plane can reach the bottom. A quirk with its bottom width at 0″ does this beside a fillet, a half circle bead or the edge side of an ovolo. Inward of an ovolo it doesn’t: there the quirk is cut by carrying the ovolo’s curve on below the surface, which gives it its width (pp.&nbsp;395–96).

*Cutting a quirk by carrying the ovolo’s curve on is Whelan’s. The rest is our own reasoning.* {.basis}

### A feather edge {#feather-edge}

![Drawing of SQF](../../../figures/moldings/feather-edge.svg)

A curve runs up to the vertical and a wall drops straight back down beside it, or a wall rises and a curve drops straight down from its top. That leaves a sliver of wood that thins to nothing and breaks off. Here a scotia starts straight down right after the quirk’s wall up.

An ovolo, cove, scotia or reverse ogee added from the palette has a Sweep of 90°, which runs its curve to the vertical. Whelan allows an ovolo or cove of a quarter circle or less (pp.&nbsp;219–21, 395–98). Lower the Sweep to draw the curve stopping short, with no feather edge. A real cut would stop a little short of the vertical and leave the arris slightly round, close to what is drawn, so a feather edge gets no ring. One of Whelan’s own examples, OVOLO and raised COVE (VrC, pp.&nbsp;395, 400), has one.

*The quarter circle or less and VrC are Whelan’s. That a feather edge breaks off, and that a real cut stops short of the vertical, is our own reasoning.* {.basis}

### Cases you’ll meet {#cases}

#### Two quirks side by side {#two-quirks}

![Drawing of FQQF](../../../figures/moldings/two-quirks.svg)

Whelan’s quirk is one narrow groove at the inner end of a molding or between two other elements (pp.&nbsp;395–96). Two quirks in a row leave a wall with no wood between them, so the plane cuts one wider groove while the name lists two quirks. Put an element between them, or use one wider quirk. Two quirks back to back across the center line, with no center element, do the same.

*What a quirk is comes from Whelan. That two in a row can’t be cut is our own reasoning.* {.basis}

#### A raised quirk {#raised-quirk}

![Drawing of FrQV](../../../figures/moldings/raised-quirk.svg)

A quirk’s inner side is a wall straight up. Raising the quirk adds a wall straight back down on the same line, with no wood between them, so what the plane cuts is only a quirk with one side lower. Drop the quirk, or leave it level.

*This is our own reasoning, not Whelan’s.* {.basis}

#### A quirk beside the top of a cove {#quirk-by-cove}

![Drawing of FQC](../../../figures/moldings/quirk-by-cove.svg)

At a Sweep of 90°, a cove, scotia or reverse ogee ends straight up at its inner end. A quirk inward of it drops straight down from the same point, which leaves a feather edge as deep as the quirk. Lower the Sweep to leave wood beside the quirk. A quirk is cut by carrying a convex curve on below the surface (pp.&nbsp;395–96), and beside a concave end there is no curve to carry. A quirk on the edge side of a cove, or inward of a beak, is fine, because those ends are level. This is a feather edge, so it gets no ring.

*How a quirk is cut is Whelan’s. That it leaves a feather edge beside a cove is our own reasoning.* {.basis}

#### A half circle bead with no quirk {#bead-without-quirk}

![Drawing of B](../../../figures/moldings/bead-without-quirk.svg)

A bead is at most a half circle (p.&nbsp;403), and at a half circle its inner side ends straight down. Against the board face, or beside an element that stands higher, that leaves no quirk beside the bead, only a crevice with no width. A side-bead plane always leaves a quirk on the inner side of the bead (Hack 1999). Put a quirk inward of the bead (QB), or make the bead lower than a half circle. One side of the crevice is a curve, so it gets no ring.

*The half circle is Whelan’s, and the quirk beside a side bead is Hack’s. That a bead needs one is our own reasoning.* {.basis}

## Sources {#sources}

- Anderson, Bill. “How to Restore Antique Beading Planes.” *Wood and Shop*, September 10, 2015 (updated February 12, 2025). <https://woodandshop.com/how-to-restore-antique-beading-planes/>.
- Bickford, Matt. “Half Set of Hollows and Rounds versus a Full Set.” *Musings from Big Pink* (blog), October 10, 2017. <https://musingsfrombigpink.blogspot.com/2017/10/half-set-of-hollows-and-rounds-versus.html>.
- Bickford, Matt. “Snipes Bill Planes: An Introduction.” *Musings from Big Pink* (blog), December 22, 2010. <https://musingsfrombigpink.blogspot.com/2010/12/snipes-bill-planes-introduction.html>.
- Bickford, Matt. “Snipes Bills and Beads.” *Musings from Big Pink* (blog), January 11, 2011. <https://musingsfrombigpink.blogspot.com/2011/01/snipes-bills-and-beads.html>.
- Bickford, Matt. “Spring Angles.” *Musings from Big Pink* (blog), March 21, 2015. <http://musingsfrombigpink.blogspot.com/2015/03/>.
- Bickford, Matt. “Spring Angles: An Addendum.” *Musings from Big Pink* (blog), March 22, 2015. <http://musingsfrombigpink.blogspot.com/2015/03/>.
- Bickford, Matthew. “How to Create Custom Moldings with Handplanes.” *Fine Woodworking*, no. 272 (Tools & Shops 2019). Posted October 29, 2018. <https://www.finewoodworking.com/2018/10/29/create-custom-moldings-handplanes>.
- Bickford, Matthew Sheldon. “The Case for Hollows and Rounds.” Excerpt from *Mouldings in Practice*. *Lost Art Press* (blog), August 15, 2025. <https://blog.lostartpress.com/2025/08/15/the-case-for-hollows-and-rounds/>.
- Bickford, Matthew Sheldon. *Mouldings in Practice*. Edited by Christopher Schwarz. Fort Mitchell, KY: Lost Art Press, 2012. <https://search.worldcat.org/title/808487145>.
- Cherubini, Adam. “Re: Moulding Plane Sizes.” WoodCentral forums, n.d. <https://www.woodcentral.com/forums/topic/3035003/Moulding%20Plane%20Sizes>.
- Hack, Garrett. “Soften Hard Edges with a Side Bead.” *Fine Woodworking*, no. 134 (January/February 1999). <https://finewoodworking.com/1999/02/01/soften-hard-edges-with-a-side-bead>.
- Heathcott. *Plane* (centre bead). Sheffield, England, circa 1829–1849. Artifact no. 2004.1639. Ingenium, Canada’s Museums of Science and Innovation, Ottawa. <https://collection.ingenium.ca/item/2004.1639.001>.
- Houghton, Bill, et al. “Some Wood Plane Questions.” WoodCentral forums, September 24, 2007. <https://www.woodcentral.com/forums/topic/3114727/some-wood-plane-questions>.
- Pavlak, Bill. “Four Hand-Tool Approaches to Side Beads.” *Fine Woodworking*, no. 316 (March/April 2025). Posted November 15, 2023; updated February 20, 2025. <https://www.finewoodworking.com/2025/02/20/cutting-side-beads>.
- Underhill, Roy, host. “Hollows & Rounds.” *The Woodwright’s Shop*, season 35, episode 9. Aired November 14, 2015, on PBS. <https://www.pbs.org/video/woodwrights-shop-hollows-rounds>.
- Whelan, John M. *The Wooden Plane: Its History, Form, and Function*. Mendham, NJ: Astragal Press, 1993. <https://search.worldcat.org/title/29742201>.
