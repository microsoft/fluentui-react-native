# ThemedRoot interaction

Start in pointer modality. Non-modifier desktop keyboard events select keyboard modality.
Pointer and touch capture restore pointer modality. Update before calling the corresponding user
handler once; do not consume the event or override the caller's responder decision. Only subscribed
readers rerender on modality changes. Nested roots never install duplicate trackers.
