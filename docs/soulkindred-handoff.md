# SoulKindred native handoff

This is a React + Tailwind web prototype. Screen IDs 1–80 in `src/prototype.ts` form the review registry; the in-app Prototype Index launches flows A–J and failure scenarios. Expo, React Native and TypeScript are production targets, not installed runtime services.

## Visual system

Design at 390 × 844 using safe-area insets. Keep content scrollable above the navigation or session controls; use 44-point touch targets and visible focus/accessibility states. Apply 4, 8, 12, 16, 24 and 32 spacing steps, 12/20/28 radii, Fraunces editorial headings and Manrope interface type. Port CSS semantic foreground, secondary, surface, border, selection and focus tokens to native theme maps; verify every pairing in Dark and Light. Follow OS theme for System. Use individually labeled scores and text equivalents for waveforms, silent scenes and camera gestures. Check keyboard/screen-reader access, safe-area insets, text scaling and reduced motion.

## Renderer and assets

Use the scene art as fallback, not as a GLB. Proposed native mapping: Cabin → Companion Cabin; Campfire → Worry Fire and group campfire; Lake Cabin → Reflection Lake; Beach Bungalow → tropical access. Validate actual supplied files in Blender: dimensions, transforms, texture output, rig axes, gaze, anchors, idle clip compatibility and performance budget. Meshy handles alternate appearance and auto rigging; Mixamo supplies compatible body motions. Three.js/R3F is a proposed renderer, with native lifecycle and rendering performance still to be validated.

`SceneDescriptor` should specify asset URL/version, bundled fallback still, camera presets (`wide`, `companion`, `close`, `static`), ambient track, accessibility description, spawn and chair/ground anchor, hotspot list, supported clips, face rig flag and low-motion alternative. Clip list: wave, chair sit, cross-legged sit, lie down, stand, idle breathing/fidget, rock toss, worry toss, seated/standing transitions, listening, speech, nod, blink, smile. Mix/retarget clips automatically, never expose controls for rig configuration. Facial speech is optional pending compatible rig and sync timing. Make idle/pose labels available in static and audio-only modes.

## Session interfaces

`VoiceSession` is governed by one controller. Fields: `id`, `companionIds`, `threadId`, optional `sceneId`, optional room connection, lifecycle status, `micEnabled`, `permission`, `mode`, route preference, `activeSpeaker`, caption segments with timestamps, optional usage, and interruption reason. Events: requestPermission, connect, ready, start/stop mic, interim/final transcript, responseStarted/Finished, interrupt, reconnect, allowanceReached, switchToText, end. Maintain the same personality, thread and scene context across voice and text. End immediately stops LiveKit tracks, synthesis, timers and local playback. Reconnect pauses playback/tracks until connection recovers. Captions are optional and identify who speaks. Mute is independent of network state.

Inworld provides speech and expressive output. Serenity, Sunny, Sage and Ember are app labels, not vendor IDs. Validate speech recognition, routing, captions and interruption through a LiveKit + LiveKit Agents spike. Do not infer audio permissions or autoplay. Kindred Intelligence resolves privately scoped history, chosen personality and current scene. The group coordinator explicitly tracks speaker order, group/directed turns and per-participant state; no automatic one-on-one memory access. Validate supplier costs before setting allowances or final prices.

## Data, safety and commerce

Clerk covers adult confirmation and account state. Convex data model separates private journal entries, AI memory facts, chats, and explicitly selected visual keepsakes. Add auditable consent/revocation, export, deletion and group participant boundaries. Award Sparks through idempotent ledger entries, never sell them or charge inactivity. RevenueCat receipts should be verified before unlocking the provisional paid plans/items; restoration must reconcile entitlements separately from earned rewards. Test locale and free Help resources before launch. Never imply sentience, clinical care, crisis monitoring, or emotional obligations. Never show an upgrade prompt in a distress flow. Future tools require moderation, private invitations, and explicit share/leave/block/report controls.

## Wellness & Mood Lottie emojis

The 16 bundled Lottie JSON animations in `src/lottie/` (`mood-low`, `mood-uneasy`, `mood-okay`, `mood-good`, `mood-bright`, `relax-breathing`, `relax-body`, `relax-grounding`, `relax-bedtime`, `relax-fire`, `relax-quiet`, `relax-gratitude`, `journal-favorite`, `tag-nature`, `tag-peaceful`, `spark-celebrate`) use standard Lottie 5.7.4 vector shape layers and map 1:1 from `lottie-react` on web to `lottie-react-native` in Expo.

Keep animations lazy-loaded and pause on each asset’s configured `heroFrame` (`LOTTIE_META` in `src/LottieEmoji.tsx`) whenever reduced motion or Static scene mode is enabled. Use `trigger="hover"` or `trigger="active"` in pickers and lists to keep unselected cards calm, `trigger="once"` for favorite/grounding bursts, and synchronized speed (`0.375` on the 3s loop for an 8s inhale/exhale cycle) in Guided Breathing.
