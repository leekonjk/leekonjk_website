import math
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def create_cover():
    width = 1200
    height = 630
    
    # Base background: deep slate black matching Leekon Studio
    img = Image.new('RGB', (width, height), (13, 14, 18))
    
    # 1. Background Grid (square grid across entire canvas)
    grid_img = Image.new('RGBA', (width, height), (0, 0, 0, 0))
    grid_draw = ImageDraw.Draw(grid_img)
    grid_size = 40
    for x in range(0, width, grid_size):
        grid_draw.line([(x, 0), (x, height)], fill=(24, 27, 34, 120), width=1)
    for y in range(0, height, grid_size):
        grid_draw.line([(0, y), (width, y)], fill=(24, 27, 34, 120), width=1)
        
    img.paste(Image.alpha_composite(Image.new('RGBA', (width, height), (13, 14, 18, 255)), grid_img).convert('RGB'))
    
    # 2. Rich Radial Ambient Glow on right side
    glow = Image.new('RGBA', (width, height), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    cx, cy = 940, 310
    for r in range(360, 0, -4):
        norm = 1.0 - (r / 360.0)
        alpha = int((norm ** 1.9) * 115)
        glow_draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(235, 65, 45, alpha))
    
    glow = glow.filter(ImageFilter.GaussianBlur(35))
    img.paste(glow, (0, 0), glow)
    
    # 3. Isometric 3D Scene Layer
    iso_layer = Image.new('RGBA', (width, height), (0, 0, 0, 0))
    iso_draw = ImageDraw.Draw(iso_layer)
    
    # Isometric constants (30 degree projection)
    dx = 50.0
    dy = 28.8
    dz = 58.0
    ox = 940.0
    oy = 320.0
    
    def project(u, v, z):
        x = ox + (u - v) * dx
        y = oy + (u + v) * dy - z * dz
        return (x, y)
    
    # Draw floor isometric grid with warm glowing red-tinted lines
    grid_range = range(-4, 5)
    for u in grid_range:
        p1 = project(u, -4, 0)
        p2 = project(u, 4, 0)
        iso_draw.line([p1, p2], fill=(68, 25, 25, 180), width=1)
    for v in grid_range:
        p1 = project(-4, v, 0)
        p2 = project(4, v, 0)
        iso_draw.line([p1, p2], fill=(68, 25, 25, 180), width=1)
        
    def draw_iso_cube(u, v, z, is_glowing=False):
        # 8 cube corners
        p00 = project(u, v, z)          # back
        p10 = project(u + 1, v, z)      # right
        p11 = project(u + 1, v + 1, z)  # front
        p01 = project(u, v + 1, z)      # left
        
        t00 = project(u, v, z + 1)
        t10 = project(u + 1, v, z + 1)
        t11 = project(u + 1, v + 1, z + 1)
        t01 = project(u, v + 1, z + 1)
        
        if is_glowing:
            top_fill = (255, 114, 90)
            left_fill = (235, 78, 56)
            right_fill = (196, 48, 32)
            edge_col = (255, 150, 130)
            wire_col = (180, 40, 25)
        else:
            top_fill = (52, 58, 70)
            left_fill = (38, 43, 53)
            right_fill = (26, 30, 38)
            edge_col = (72, 80, 96)
            wire_col = (16, 18, 24)
            
        # Front-Left Face (p01, p11, t11, t01)
        left_poly = [p01, p11, t11, t01]
        iso_draw.polygon(left_poly, fill=left_fill)
        iso_draw.line(left_poly + [p01], fill=wire_col, width=2)
        iso_draw.line([t01, t11], fill=edge_col, width=1)
        
        # Front-Right Face (p11, p10, t10, t11)
        right_poly = [p11, p10, t10, t11]
        iso_draw.polygon(right_poly, fill=right_fill)
        iso_draw.line(right_poly + [p11], fill=wire_col, width=2)
        iso_draw.line([t11, t10], fill=edge_col, width=1)
        
        # Top Face (t00, t10, t11, t01)
        top_poly = [t00, t10, t11, t01]
        iso_draw.polygon(top_poly, fill=top_fill)
        iso_draw.line(top_poly + [t00], fill=wire_col, width=2)
        iso_draw.line([t00, t10, t11], fill=edge_col, width=1)
    
    # Symmetrical geometric formation matching Leekon Studio
    cube_data = [
        # Back tower at (-1, -1)
        (-1, -1, 0, False),
        (-1, -1, 1, False),
        (-1, -1, 2, False),
        
        # Left wing (2x2 cluster)
        (-2, 0, 0, False),
        (-2, 1, 0, False),
        (-1, 0, 0, False),
        (-1, 1, 0, False),
        
        # Right wing (2x2 cluster)
        (0, -2, 0, False),
        (1, -2, 0, False),
        (0, -1, 0, False),
        (1, -1, 0, False),
        
        # Glowing Center Cube
        (0, 0, 0, True),
        
        # Front wing (2x2 cluster)
        (0, 1, 0, False),
        (1, 0, 0, False),
        (1, 1, 0, False),
        (1, 2, 0, False),
        (2, 1, 0, False),
    ]
    
    # Sort strictly using painter's algorithm:
    # Furthest to closest (lowest u+v, lowest z first)
    cube_data.sort(key=lambda item: (item[0] + item[1], item[2]))
    
    for u, v, z, is_glow in cube_data:
        draw_iso_cube(u, v, z, is_glowing=is_glow)
        
    img.paste(iso_layer, (0, 0), iso_layer)
    
    # 4. Typography & Layout
    draw = ImageDraw.Draw(img)
    
    font_bold = "C:/Windows/Fonts/segoeuib.ttf"
    font_reg = "C:/Windows/Fonts/segoeui.ttf"
    font_mono = "C:/Windows/Fonts/consola.ttf"
    
    tag_font = ImageFont.truetype(font_bold, 15)
    title_font = ImageFont.truetype(font_bold, 66)
    subtitle_font = ImageFont.truetype(font_reg, 25)
    url_font = ImageFont.truetype(font_mono, 18)
    
    # Top Tag: LEEKON STUDIO · BLOG
    draw.text((80, 110), "LEEKON STUDIO  ·  BLOG", fill=(235, 83, 60), font=tag_font)
    
    # Main H1 Title
    draw.text((80, 175), "UNITY GAME", fill=(255, 255, 255), font=title_font)
    draw.text((80, 255), "MOBILE GUIDE", fill=(255, 92, 66), font=title_font)
    
    # Subtitle
    subtitle = "How to build, optimize, and hit 60 FPS on Android & iOS."
    draw.text((80, 365), subtitle, fill=(148, 163, 184), font=subtitle_font)
    
    # Accent Red Bar
    draw.rounded_rectangle([(80, 425), (140, 431)], radius=3, fill=(235, 83, 60))
    
    # Bottom URL
    draw.text((80, 520), "leekon.studio/blog", fill=(100, 116, 139), font=url_font)
    
    # Save Image
    os.makedirs("public/uploads/blog", exist_ok=True)
    out_path = "public/uploads/blog/blog-cover-unity-mobile-game.jpg"
    img.save(out_path, format="JPEG", quality=92)
    print(f"Refined cover saved to {out_path} ({os.path.getsize(out_path)} bytes)")

def create_svg_diagrams():
    os.makedirs("public/uploads/blog", exist_ok=True)
    
    # Diagram 1: Mobile Frame Budget (16.6ms Breakdown)
    svg1 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 440" role="img" aria-label="Mobile 60 FPS Frame Budget: 16.6 milliseconds divided between CPU, Physics, Rendering, and Thermal Headroom">
  <defs>
    <style>
      text { font-family: ui-monospace, Consolas, Menlo, monospace; fill: #f1f2f5; }
      .title { font-family: system-ui, Segoe UI, Arial, sans-serif; font-size: 15px; fill: #ff5c42; letter-spacing: 2px; font-weight: 700; }
      .label { font-size: 14px; fill: #a6abb6; }
      .bold { font-weight: 700; font-size: 16px; }
      .num { font-size: 22px; font-weight: 700; }
      .card { fill: #191c22; stroke: #2d313a; stroke-width: 2; rx: 8; }
      .card-accent { fill: #2a1512; stroke: #ff5c42; stroke-width: 2; rx: 8; }
      .bar-bg { fill: #191c22; rx: 6; }
    </style>
  </defs>
  
  <!-- Outer Canvas -->
  <rect width="960" height="440" fill="#121419" rx="10"/>
  <rect x="1" y="1" width="958" height="438" fill="none" stroke="#1f2229" stroke-width="2" rx="9"/>
  
  <text x="40" y="48" class="title">MOBILE 60 FPS FRAME BUDGET · 16.6 MS ALLOCATION</text>
  <text x="40" y="78" class="label">Aim for 11–13 ms total load so devices stay cool and avoid OS thermal throttling.</text>

  <!-- Big Progress Timeline Bar -->
  <g transform="translate(40, 110)">
    <!-- Total Bar Container (880px wide = 16.6ms) -->
    <rect width="880" height="48" fill="#181a20" stroke="#2d313a" stroke-width="2" rx="6"/>
    
    <!-- Script Logic (186px = 3.5ms) -->
    <rect x="2" y="2" width="186" height="44" fill="#3b82f6" rx="4"/>
    <text x="95" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">Scripts (3.5 ms)</text>
    
    <!-- Physics (133px = 2.5ms) -->
    <rect x="190" y="2" width="133" height="44" fill="#8b5cf6" rx="4"/>
    <text x="256" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">Physics (2.5 ms)</text>
    
    <!-- Rendering & Draw Calls (212px = 4.0ms) -->
    <rect x="325" y="2" width="212" height="44" fill="#eab308" rx="4"/>
    <text x="431" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="#121419">Render &amp; SRP (4.0 ms)</text>
    
    <!-- Thermal Headroom (341px = 6.6ms) -->
    <rect x="539" y="2" width="339" height="44" fill="#10b981" rx="4"/>
    <text x="708" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">Thermal Headroom (6.6 ms)</text>
  </g>

  <!-- Metric Cards Below -->
  <g transform="translate(40, 190)">
    <!-- Card 1: Scripts -->
    <rect class="card" x="0" y="0" width="205" height="180"/>
    <rect x="0" y="0" width="205" height="6" fill="#3b82f6" rx="3"/>
    <text x="20" y="38" class="label">CPU SCRIPTING</text>
    <text x="20" y="70" class="num" fill="#3b82f6">~3.5 ms</text>
    <text x="20" y="105" class="label">· Zero GC in Update</text>
    <text x="20" y="130" class="label">· Pre-warmed pools</text>
    <text x="20" y="155" class="label">· Event-driven UI</text>

    <!-- Card 2: Physics -->
    <rect class="card" x="225" y="0" width="205" height="180"/>
    <rect x="225" y="0" width="205" height="6" fill="#8b5cf6" rx="3"/>
    <text x="245" y="38" class="label">FIXED TIMESTEP</text>
    <text x="245" y="70" class="num" fill="#8b5cf6">~2.5 ms</text>
    <text x="245" y="105" class="label">· FixedDelta = 0.02s</text>
    <text x="245" y="130" class="label">· Simple colliders</text>
    <text x="245" y="155" class="label">· Layer collision matrix</text>

    <!-- Card 3: Render -->
    <rect class="card" x="450" y="0" width="205" height="180"/>
    <rect x="450" y="0" width="205" height="6" fill="#eab308" rx="3"/>
    <text x="470" y="38" class="label">DRAW CALLS &amp; URP</text>
    <text x="470" y="70" class="num" fill="#eab308">~4.0 ms</text>
    <text x="470" y="105" class="label">· Under 35 batches</text>
    <text x="470" y="130" class="label">· Single shadow cascade</text>
    <text x="470" y="155" class="label">· ASTC 6x6 textures</text>

    <!-- Card 4: Thermal Safety -->
    <rect class="card-accent" x="675" y="0" width="205" height="180"/>
    <rect x="675" y="0" width="205" height="6" fill="#10b981" rx="3"/>
    <text x="695" y="38" class="label">HEADROOM (SAFETY)</text>
    <text x="695" y="70" class="num" fill="#10b981">6.6 ms</text>
    <text x="695" y="105" class="label">· Phone stays cool</text>
    <text x="695" y="130" class="label">· No clock throttling</text>
    <text x="695" y="155" class="label">· Battery friendly</text>
  </g>
  
  <text x="480" y="410" text-anchor="middle" font-size="13" fill="#6f7480">Target budget: 16.6ms (60 FPS) on Android and iOS devices.</text>
</svg>"""

    with open("public/uploads/blog/mobile-frame-budget.svg", "w", encoding="utf-8") as f:
        f.write(svg1)
    print("Created public/uploads/blog/mobile-frame-budget.svg")

    # Diagram 2: Draw Call Batching & Memory Optimization Pipeline
    svg2 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="Unity mobile optimization pipeline: reducing 180+ unbatched draw calls down to 25 draw calls using SRP batcher, ASTC compression and object pooling">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 10 5 0 10z" fill="#ff5c42"/>
    </marker>
    <style>
      text { font-family: ui-monospace, Consolas, Menlo, monospace; fill: #f1f2f5; }
      .head { font-family: system-ui, Segoe UI, Arial, sans-serif; font-size: 15px; fill: #6f7480; letter-spacing: 2px; }
      .box { fill: #191c22; stroke: #2d313a; stroke-width: 2; rx: 8; }
      .box-bad { fill: #20171a; stroke: #ef4444; stroke-width: 2; rx: 8; }
      .box-good { fill: #13241b; stroke: #10b981; stroke-width: 2; rx: 8; }
      .badge-bad { fill: #ef4444; font-weight: 700; font-size: 14px; }
      .badge-good { fill: #10b981; font-weight: 700; font-size: 14px; }
      .sub { fill: #94a3b8; font-size: 13px; }
      .path-arrow { stroke: #ff5c42; stroke-width: 2; fill: none; }
    </style>
  </defs>

  <rect width="960" height="420" fill="#121419" rx="10"/>
  <rect x="1" y="1" width="958" height="418" fill="none" stroke="#1f2229" stroke-width="2" rx="9"/>
  
  <text x="40" y="48" class="head">MOBILE PIPELINE · UNOPTIMIZED VS. PRODUCTION READY</text>

  <!-- Left Side: Unoptimized (Desktop Default) -->
  <g transform="translate(50, 90)">
    <rect class="box-bad" width="370" height="260"/>
    <text x="30" y="42" font-size="18" font-weight="700" fill="#ffffff">Default Desktop Setup</text>
    <text x="30" y="70" class="badge-bad">✕ Stutter &amp; Device Heating</text>
    
    <g transform="translate(30, 105)">
      <text y="0" class="sub">Draw calls: 180+ (No static/GPU batching)</text>
      <text y="28" class="sub">Textures: Uncompressed RGBA (1.8 GB RAM)</text>
      <text y="56" class="sub">Instantiate/Destroy: GC spike every 4s</text>
      <text y="84" class="sub">Shadows: 4 cascades + Soft filtering</text>
      <text y="112" class="sub">Result: 28–42 FPS, high thermal drain</text>
    </g>
  </g>

  <!-- Center Arrow -->
  <g transform="translate(440, 220)">
    <path class="path-arrow" marker-end="url(#arrow)" d="M0 0 L60 0"/>
    <text x="30" y="-14" text-anchor="middle" font-size="12" fill="#ff5c42" font-weight="700">OPTIMIZE</text>
  </g>

  <!-- Right Side: Optimized (Leekon Studio Standard) -->
  <g transform="translate(540, 90)">
    <rect class="box-good" width="370" height="260"/>
    <text x="30" y="42" font-size="18" font-weight="700" fill="#ffffff">Production Mobile Setup</text>
    <text x="30" y="70" class="badge-good">✓ Smooth 60 FPS &amp; Cool Device</text>
    
    <g transform="translate(30, 105)">
      <text y="0" class="sub">Draw calls: &lt; 30 (SRP Batcher + Atlasing)</text>
      <text y="28" class="sub">Textures: ASTC 6x6 / 8x8 (340 MB RAM)</text>
      <text y="56" class="sub">Object Pooling: Zero runtime allocations</text>
      <text y="84" class="sub">Shadows: 1 cascade, 25m distance</text>
      <text y="112" class="sub">Result: Rock-solid 60 FPS, cool phone</text>
    </g>
  </g>

  <text x="480" y="388" text-anchor="middle" font-size="13" fill="#6f7480">Profile with Unity Frame Debugger and Unity Profiler over ADB.</text>
</svg>"""

    with open("public/uploads/blog/mobile-render-pipeline.svg", "w", encoding="utf-8") as f:
        f.write(svg2)
    print("Created public/uploads/blog/mobile-render-pipeline.svg")

if __name__ == "__main__":
    create_cover()
    create_svg_diagrams()
