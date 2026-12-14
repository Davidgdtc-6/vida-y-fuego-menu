# Liquid Glass UI (vendored subset)

Source: https://github.com/bilalgursen/liquid-glass — MIT License.
Copied verbatim (no engine or shader changes): `engine.ts`, `dom-snapshot.ts`, `glass-layer.tsx`.

This project uses the official `GlassLayer` engine directly on its existing DOM controls,
so every handler, state and contract of the menu stays untouched. The components are applied
selectively; surfaces without WebGL use the project's CSS glass fallback.
