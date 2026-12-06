    // Número de WhatsApp de la pastelería (reemplazar por el número real con código de país)
    const WHATSAPP_NUMBER = '51999999999';

    // Catálogo de postres en los 2 mostradores (Izquierda: Vitrina Seca | Derecha: Vitrina Refrigerada)
    const PRODUCTS = [
      // --- VITRINA REFRIGERADA VERTICAL (Derecha, x ≈ 0.95) ---
      // Nivel 1 (Superior, y ≈ 1.48)
      {
        id: 'torta-chocolate-humeda',
        name: 'Torta de Chocolate Húmeda',
        price: 8.50,
        showcase: 'Vitrina Refrigerada',
        level: 'Nivel Superior',
        description: 'Bizcocho intenso de cacao peruano con doble relleno y cobertura de fudge artesanal.',
        ingredients: ['Cacao 60%', 'Fudge casero', 'Leche fresca', 'Mantequilla'],
        shape: 'cake-slice',
        color: '#3b1e14',
        accentColor: '#1f0e08',
        position: [0.19, 1.48, 0.05]
      },
      {
        id: 'tres-leches-clasico',
        name: 'Tres Leches Clásico',
        price: 8.00,
        showcase: 'Vitrina Refrigerada',
        level: 'Nivel Superior',
        description: 'Bizcochuelo esponjoso embebido en mezcla de tres leches y coronado con merengue suave.',
        ingredients: ['Leche evaporada', 'Leche condensada', 'Crema de leche', 'Canela'],
        shape: 'cake-slice',
        color: '#fff8eb',
        accentColor: '#d9a05b',
        position: [0.56, 1.48, 0.05]
      },
      {
        id: 'pie-de-limon',
        name: 'Pie de Limón',
        price: 7.50,
        showcase: 'Vitrina Refrigerada',
        level: 'Nivel Superior',
        description: 'Base crocante de galleta con crema cítrica de limón sutil y merengue flameado.',
        ingredients: ['Limón sutil', 'Galleta vainilla', 'Leche condensada', 'Merengue'],
        shape: 'cake-slice',
        color: '#f7e98e',
        accentColor: '#ffffff',
        position: [0.93, 1.48, 0.05]
      },

      // Nivel 2 (Medio-alto, y ≈ 1.15)
      {
        id: 'tiramisu-artesanal',
        name: 'Tiramisú Artesanal',
        price: 9.00,
        showcase: 'Vitrina Refrigerada',
        level: 'Nivel Medio-Alto',
        description: 'Capas de bizcotelas humedecidas en café espresso con crema suave y cacao espolvoreado.',
        ingredients: ['Café espresso', 'Crema de queso', 'Bizcotelas', 'Cacao'],
        shape: 'cup-dessert',
        color: '#f3e5d0',
        accentColor: '#4a2c18',
        position: [0.33, 1.15, 0.05]
      },
      {
        id: 'cheesecake-arandanos',
        name: 'Cheesecake de Arándanos',
        price: 9.00,
        showcase: 'Vitrina Refrigerada',
        level: 'Nivel Medio-Alto',
        description: 'Crema de queso horneada sobre base crocante cubierta con compota natural de arándanos.',
        ingredients: ['Queso crema', 'Arándanos frescos', 'Galleta crocante', 'Vainilla'],
        shape: 'cup-dessert',
        color: '#fffdf9',
        accentColor: '#4c1d95',
        position: [0.79, 1.15, 0.05]
      },

      // Nivel 3 (Medio-bajo, y ≈ 0.82)
      {
        id: 'pionono-manjar-blanco',
        name: 'Pionono de Manjar Blanco',
        price: 6.50,
        showcase: 'Vitrina Refrigerada',
        level: 'Nivel Medio-Bajo',
        description: 'Enrollado suave de vainilla relleno con abundante manjar blanco de olla.',
        ingredients: ['Manjar blanco', 'Harina pastelera', 'Huevos frescos', 'Azúcar impalpable'],
        shape: 'roll-cake',
        color: '#f2d399',
        accentColor: '#8c5319',
        position: [0.29, 0.82, 0.05]
      },
      {
        id: 'torta-helada-fresa',
        name: 'Torta Helada de Fresa',
        price: 7.00,
        showcase: 'Vitrina Refrigerada',
        level: 'Nivel Medio-Bajo',
        description: 'Combinación refrescante de gelatina de fresa, carlota cremosa y bizcochuelo.',
        ingredients: ['Fresa natural', 'Gelatina', 'Leche evaporada', 'Bizcochuelo'],
        shape: 'cake-slice',
        color: '#fb7185',
        accentColor: '#ffe4e6',
        position: [0.83, 0.82, 0.05]
      },

      // Nivel 4 (Base refrigerada, y ≈ 0.50)
      {
        id: 'porcion-choco-fudge',
        name: 'Porción Choco-Fudge Para llevar',
        price: 8.50,
        showcase: 'Vitrina Refrigerada',
        level: 'Nivel Base',
        description: 'Porción generosa de torta de chocolate lista en envase protector hermético.',
        ingredients: ['Cacao oscuro', 'Fudge artesanal', 'Chispas de chocolate'],
        shape: 'dome-cake',
        color: '#2e150c',
        accentColor: '#5c2b19',
        position: [0.29, 0.50, 0.08]
      },
      {
        id: 'torta-trufa-lucuma',
        name: 'Torta Trufa & Lúcuma Para llevar',
        price: 9.50,
        showcase: 'Vitrina Refrigerada',
        level: 'Nivel Base',
        description: 'Bizcocho de chocolate relleno con crema de lúcuma peruana en envase individual.',
        ingredients: ['Pulpa de lúcuma', 'Cacao', 'Crema chantilly'],
        shape: 'dome-cake',
        color: '#3a1c11',
        accentColor: '#d97706',
        position: [0.83, 0.50, 0.08]
      },

      // --- VITRINA SECA DE MADERA Y VIDRIO (Izquierda, x ≈ -1.05) ---
      // Nivel Superior (y ≈ 1.38)
      {
        id: 'brownies-pecanas',
        name: 'Brownies con Pecanas',
        price: 6.00,
        showcase: 'Vitrina Normal',
        level: 'Nivel Superior',
        description: 'Cuadrados densos y húmedos de chocolate bitter con pecanas tostadas en bandeja con papel kraft.',
        ingredients: ['Chocolate bitter', 'Pecanas tostadas', 'Mantequilla', 'Cacao'],
        shape: 'brownie-box',
        color: '#38180e',
        accentColor: '#92400e',
        position: [-0.525, 1.38, 0.02]
      },

      // Nivel Medio (y ≈ 1.07)
      {
        id: 'milhojas-de-manjar',
        name: 'Milhojas de Manjar',
        price: 5.00,
        showcase: 'Vitrina Normal',
        level: 'Nivel Medio',
        description: 'Capas crujientes de masa hojaldre horneada, rellenas de manjar blanco y azúcar finísima.',
        ingredients: ['Masa hojaldre', 'Manjar blanco', 'Azúcar impalpable'],
        shape: 'millefeuille',
        color: '#e6b87d',
        accentColor: '#ffffff',
        position: [-0.725, 1.07, 0.04]
      },
      {
        id: 'milhojas-doble-relleno',
        name: 'Milhojas Doble Relleno',
        price: 5.00,
        showcase: 'Vitrina Normal',
        level: 'Nivel Medio',
        description: 'Hojaldre dorado recién horneado con doble capa cremosa de manjar tradicional.',
        ingredients: ['Masa hojaldre', 'Doble manjar', 'Azúcar impalpable'],
        shape: 'millefeuille',
        color: '#dfa866',
        accentColor: '#ffffff',
        position: [-0.325, 1.07, 0.04]
      },

      // Nivel Inferior (y ≈ 0.77)
      {
        id: 'alfajor-artesanal-maicena',
        name: 'Alfajor Artesanal de Maicena',
        price: 5.50,
        showcase: 'Vitrina Normal',
        level: 'Nivel Inferior',
        description: 'Galletas suaves que se deshacen en la boca unidas con manjar blanco y azúcar impalpable.',
        ingredients: ['Maicena fina', 'Mantequilla', 'Manjar blanco', 'Azúcar impalpable'],
        shape: 'alfajor',
        color: '#f5deb3',
        accentColor: '#c68642',
        position: [-0.355, 0.77, 0.04]
      }
    ];

    // Distribución visual de la vitrina refrigerada: 3 - 4 - 3 - 4 (14 piezas visibles).
    // Se reutilizan productos del catálogo original para no inventar sabores ni precios.
    // Las piezas repetidas conservan el mismo ID comercial y funcionan en el carrito.
    const REFRIGERATED_ORIGINALS = PRODUCTS.filter(p => p.showcase === 'Vitrina Refrigerada');
    const DRY_PRODUCTS = PRODUCTS.filter(p => p.showcase !== 'Vitrina Refrigerada');
    const REFRIGERATED_ROWS = [
      [0, 1, 2],
      [3, 4, 3, 4],
      [5, 6, 5],
      [7, 8, 7, 8]
    ];
    const REFRIGERATED_HEIGHTS = [1.48, 1.15, 0.82, 0.50];
    const REFRIGERATED_X = {
      3: [0.20, 0.56, 0.92],
      4: [0.17, 0.43, 0.69, 0.95]
    };
    let DISPLAY_PRODUCTS = [
      ...REFRIGERATED_ROWS.flatMap((row, rowIndex) => row.map((originalIndex, columnIndex) => ({
        ...REFRIGERATED_ORIGINALS[originalIndex],
        position: [REFRIGERATED_X[row.length][columnIndex], REFRIGERATED_HEIGHTS[rowIndex], 0.05],
        displayScale: row.length === 4 ? 0.76 : 0.92,
        displayInstance: `fridge-${rowIndex + 1}-${columnIndex + 1}`
      }))),
      ...DRY_PRODUCTS
    ];

    // Bebidas de las pantallas superiores: usan el mismo flujo de selección y carrito.
    const BEVERAGES = ['Combo 1','Combo 2','Combo 3'].map((name,i)=>({id:'offer-'+i,name,price:17,showcase:'Ofertas',level:'Promociones'}));
    const offerDescriptions=['Croissant mixto + cold brew maracuyá','Torta de chocolate + carrot cake','Mil hojas + alfajores + croissant de mantequilla'];
    function focusOffers(){
      intro=null;
      if(state.selectedProduct) closeProductDetail(false);
      const aspect = Math.max(0.15, camera.aspect);
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      const fitDistance = 0.789 / (2 * Math.tan(halfFov) * aspect * 0.76);
      state.cameraTargetPos.set(-0.525,2.14,0.06 + Math.max(1.55, fitDistance));
      state.controlsTargetPos.set(-0.525,2.12,0.04);
      state.isTransitioning=true;
    }
    document.getElementById('offers-trigger').addEventListener('click',()=>openLiveCatalog('Combos'));

    const CAMERA_PRESETS = {
      overview:     { pos: [0.02, 1.26, 3.65],  target: [0.02, 1.06, 0.0] },
      refrigerated: { pos: [0.56, 1.15, 2.25],  target: [0.56, 1.05, 0.0] },
      dry:          { pos: [-0.525, 1.15, 2.08], target: [-0.525, 1.05, 0.0] }
    };

    const state = {
      cart: [],
      selectedProduct: null,
      currentQty: 1,
      hoveredGroup: null,
      currentPreset: 'overview',
      cameraTargetPos: new THREE.Vector3(0, 1.25, 3.6),
      controlsTargetPos: new THREE.Vector3(0, 1.05, 0),
      isTransitioning: true
    };

    let scene, camera, renderer, controls, raycaster, pointer;
    let intro = null;
    const hitboxes = [];
    const clock = new THREE.Clock();

    function isPortraitScreen() {
      return window.innerHeight > window.innerWidth;
    }

    // Aplica el preset activo adaptando la distancia de cámara en pantallas verticales (aspect < 1)
    function applyCameraPreset(presetKey) {
      intro = null;
      state.currentPreset = presetKey;
      const cfg = CAMERA_PRESETS[presetKey] || CAMERA_PRESETS.overview;
      const portrait = isPortraitScreen();
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const mobileSidePad = portrait ? Math.max(1.12, 0.84 / Math.max(0.30, aspect)) : 1.0;
      const zMultiplier = portrait ? (presetKey === 'overview' ? mobileSidePad : 1.26) : (aspect < 1.35 ? 1.12 : 1.0) * (presetKey === 'overview' ? 1.10 : 1.0);

      state.cameraTargetPos.set(cfg.pos[0], cfg.pos[1], cfg.pos[2] * zMultiplier);
      state.controlsTargetPos.set(cfg.target[0], cfg.target[1], cfg.target[2]);
      state.isTransitioning = true;
    }

    // Enfoca el postre seleccionado encuadrándolo en la mitad superior si hay Bottom Sheet abierto
    function focusProductCamera(product) {
      intro = null;
      const [px, py, pz] = product.position;
      if (product.showcase === 'Bebidas') {
        const portrait = isPortraitScreen();
        state.cameraTargetPos.set(px, py + (portrait ? 0.14 : 0.08), pz + (portrait ? 1.25 : 1.03));
        state.controlsTargetPos.set(px, py - (portrait ? 0.10 : 0.04), pz);
        state.isTransitioning = true;
        return;
      }
      const portrait = isPortraitScreen();
      const yOffset = portrait ? -0.14 : 0.03;
      const zDist = portrait ? 1.18 : 0.95;

      state.cameraTargetPos.set(px, py + 0.14, pz + zDist);
      state.controlsTargetPos.set(px, py + yOffset, pz);
      state.isTransitioning = true;
    }

    function createCanvasTexture(drawFn, width = 512, height = 256) {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      drawFn(ctx, width, height);
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    }

    function createPerforatedMetalTexture() {
      return createCanvasTexture((ctx, w, h) => {
        ctx.fillStyle = '#aeb5be';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#27272a';
        const step = 22;
        for (let y = 11; y < h; y += step) {
          const offset = (Math.floor(y / step) % 2) * (step / 2);
          for (let x = 11 + offset; x < w; x += step) {
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }, 256, 256);
    }

    function createLetterboardTexture() {
      return createCanvasTexture((ctx, w, h) => {
        ctx.fillStyle = '#111827';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#1f2937';
        for (let y = 10; y < h; y += 18) {
          ctx.fillRect(0, y, w, 3);
        }

        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);

        ctx.fillStyle = '#f9fafb';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 38px Inter, sans-serif';
        ctx.fillText('HELADOS', w / 2, h * 0.25);
        ctx.font = 'bold 34px Inter, sans-serif';
        ctx.fillText('ARANDANO - LUCUMA', w / 2, h * 0.65);
      }, 512, 256);
    }

    function createMenuScreenTexture(cfg) {
      return createCanvasTexture((ctx,w,h)=>{
        ctx.fillStyle='#f7eddb';ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#78452c';ctx.fillRect(0,0,w,85);
        ctx.textAlign='center';ctx.fillStyle='#fff5df';ctx.font='bold 25px sans-serif';ctx.fillText('OFERTAS',w/2,32);ctx.font='bold 30px sans-serif';ctx.fillText(cfg.title,w/2,68);
        ctx.fillStyle='#78452c';ctx.font='bold 23px sans-serif';
        cfg.lines.forEach((line,i)=>ctx.fillText(line,w/2,130+i*34));
        ctx.fillStyle='#78452c';ctx.fillRect(15,270,w-30,70);ctx.fillStyle='#fff5df';ctx.font='bold 32px sans-serif';ctx.fillText(cfg.price,w/2,315);
      },256,360);
    }

    function createProductLabelTexture(product) {
      return createCanvasTexture((ctx, w, h) => {
        ctx.fillStyle = '#1c1917';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);

        const shortName = product.name.length > 20
          ? product.name.slice(0, 19).trim() + '…'
          : product.name;

        ctx.fillStyle = '#fffbeb';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 34px Inter, sans-serif';
        ctx.fillText(shortName, w / 2, h * 0.34);

        ctx.fillStyle = '#fcd34d';
        ctx.font = 'bold 40px Inter, sans-serif';
        ctx.fillText(`S/ ${product.price.toFixed(2)}`, w / 2, h * 0.72);
      }, 320, 148);
    }

    function initScene() {
      const container = document.getElementById('canvas-container');

      scene = new THREE.Scene();
      scene.background = new THREE.Color('#f4f1ea');
      scene.fog = new THREE.Fog('#f4f1ea', 6, 15);

      camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 30);
      applyCameraPreset('overview');
      camera.position.copy(state.cameraTargetPos);
      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reducedMotion) {
        camera.position.z *= 1.60;
        intro = { from: camera.position.clone(), start: null };
        state.isTransitioning = false;
      }

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputEncoding = THREE.sRGBEncoding;
      container.appendChild(renderer.domElement);

      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.target.copy(state.controlsTargetPos);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.minDistance = 0.65;
      controls.maxDistance = Math.max(6.5, state.cameraTargetPos.z * 1.8);
      scene.fog.near = Math.max(6, state.cameraTargetPos.z * 1.5);
      scene.fog.far = Math.max(15, scene.fog.near + 9);
      controls.minPolarAngle = 0.25;
      controls.maxPolarAngle = Math.PI / 2 - 0.04;

      controls.addEventListener('start', () => {
        if (intro) return;
        state.isTransitioning = false;
      });

      raycaster = new THREE.Raycaster();
      pointer = new THREE.Vector2();

      // Iluminación equilibrada para evitar blancos lavados en móvil
      scene.add(new THREE.AmbientLight(0xfff8ee, 0.50));

      const dirLight = new THREE.DirectionalLight(0xfff2dc, 0.72);
      dirLight.position.set(3, 5, 4);
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      scene.add(dirLight);

      const fridgeLight = new THREE.PointLight(0xfffbeb, 0.48, 1.8);
      fridgeLight.position.set(0.56, 1.5, 0.2);
      scene.add(fridgeLight);

      const dryLight = new THREE.PointLight(0xfef3c7, 0.35, 1.7);
      dryLight.position.set(-0.525, 1.4, 0.2);
      scene.add(dryLight);

      buildFloor();
      buildDryShowcaseLeft();
      buildRefrigeratedShowcaseRight();
      buildAllProducts();

      window.addEventListener('resize', onResize);
      renderer.domElement.addEventListener('pointermove', onPointerMove);
      // Selección explícita por pointer events: OrbitControls puede impedir
      // que Safari/Chrome móvil generen el click sintético después de un toque.
      const canvas = renderer.domElement;
      canvas.style.touchAction = 'none';
      const pointers = new Set();
      let tap = null;
      canvas.addEventListener('pointerdown', event => {
        pointers.add(event.pointerId);
        if (pointers.size !== 1 || event.button !== 0) { tap = null; return; }
        tap = { id: event.pointerId, x: event.clientX, y: event.clientY, time: performance.now() };
      }, true);
      canvas.addEventListener('pointermove', event => {
        if (tap && tap.id === event.pointerId && Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 10) tap = null;
      }, true);
      canvas.addEventListener('pointerup', event => {
        const candidate = tap;
        pointers.delete(event.pointerId);
        tap = null;
        if (!candidate || candidate.id !== event.pointerId || pointers.size ||
            Math.hypot(event.clientX - candidate.x, event.clientY - candidate.y) > 10 ||
            performance.now() - candidate.time > 700) return;
        // Esperar a que OrbitControls termine de procesar pointerup.
        const point = { clientX: event.clientX, clientY: event.clientY };
        requestAnimationFrame(() => onCanvasClick(point));
      }, true);
      const cancelTap = event => { pointers.delete(event.pointerId); tap = null; };
      canvas.addEventListener('pointercancel', cancelTap, true);
      canvas.addEventListener('lostpointercapture', cancelTap, true);
      window.addEventListener('blur', () => { pointers.clear(); tap = null; });
    }

    function createWoodGrainTexture(baseHex, grainHex) {
      return createCanvasTexture((ctx, w, h) => {
        ctx.fillStyle = baseHex;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = grainHex;
        for (let y = 0; y < h; y += 6) {
          ctx.lineWidth = (y % 18 === 0) ? 2.2 : 1.1;
          ctx.beginPath();
          ctx.moveTo(0, y);
          for (let x = 0; x <= w; x += 32) {
            ctx.lineTo(x, y + Math.sin((x + y) * 0.04) * 2.5);
          }
          ctx.stroke();
        }
      }, 256, 256);
    }

    function createFloorTileTexture() {
      return createCanvasTexture((ctx, w, h) => {
        ctx.fillStyle = '#c8bba7';
        ctx.fillRect(0, 0, w, h);
        // Microtextura mineral mate, determinista y sin reflejos.
        let seed = 12345;
        for (let i = 0; i < 18000; i++) {
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          const x = seed % w;
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          const y = seed % h;
          ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.045)' : 'rgba(80,65,45,0.045)';
          ctx.fillRect(x, y, 2, 2);
        }
        ctx.strokeStyle = '#a99b88';
        ctx.lineWidth = 2;
        ctx.strokeRect(1, 1, w - 2, h - 2);
      }, 256, 256);
    }

    function buildFloor() {
      const floorTex = createFloorTileTexture();
      floorTex.wrapS = THREE.RepeatWrapping;
      floorTex.wrapT = THREE.RepeatWrapping;
      floorTex.repeat.set(24, 24);
      floorTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      // Lambert evita el brillo especular de las luces sobre el pavimento.
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(18, 18),
        new THREE.MeshLambertMaterial({ map: floorTex, color: 0xc0b5a5 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);
    }

    // 2. VITRINA SECA DE MADERA Y VIDRIO (Izquierda, x = -1.05)
    function buildDryShowcaseLeft() {
      const group = new THREE.Group();
      group.position.set(-0.525, 0, 0);

      const counterWoodTex = createWoodGrainTexture('#b9824f', 'rgba(92, 53, 22, 0.22)');
      const boardWoodTex = createWoodGrainTexture('#a9713f', 'rgba(78, 43, 16, 0.25)');
      const woodMat = new THREE.MeshStandardMaterial({ map: counterWoodTex, roughness: 0.72 });
      const tableBoardMat = new THREE.MeshStandardMaterial({ map: boardWoodTex, roughness: 0.68 });
      const blackFrameMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.4 });
      const glassShelfMat = new THREE.MeshPhysicalMaterial({
        color: 0xd1fae5,
        transparent: true,
        opacity: 0.4,
        roughness: 0.1
      });
      const outerGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.08,
        roughness: 0.05,
        depthWrite: false
      });

      // Mostrador base de madera clara natural
      const baseCounter = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.72, 0.68), woodMat);
      baseCounter.position.set(0, 0.36, 0);
      baseCounter.castShadow = true;
      baseCounter.receiveShadow = true;
      group.add(baseCounter);

      // Logo original en pegatina blanca sobre el frente de madera.
      const brandTexture = new THREE.TextureLoader().load('data:image/png;base64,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');
      brandTexture.encoding = THREE.sRGBEncoding;
      brandTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const brandMaterial = new THREE.MeshBasicMaterial({ map: brandTexture, transparent: true, depthWrite: false, alphaTest: 0.02, polygonOffset: true, polygonOffsetFactor: -1 });
      const brandLogo = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.76 * 286 / 540), brandMaterial);
      brandLogo.position.set(0, 0.36, 0.342);
      group.add(brandLogo);


      // Columnas del marco negro delgado
      const postCoords = [
        [-0.45, 1.18, 0.26],
        [0.45, 1.18, 0.26],
        [-0.45, 1.18, -0.26],
        [0.45, 1.18, -0.26]
      ];
      postCoords.forEach(([x, y, z]) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.92, 0.022), blackFrameMat);
        post.position.set(x, y, z);
        group.add(post);
      });

      // Marcos horizontales superior e inferior
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.022, 0.54), blackFrameMat);
      topBar.position.set(0, 1.64, 0);
      group.add(topBar);

      const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.022, 0.54), blackFrameMat);
      botBar.position.set(0, 0.73, 0);
      group.add(botBar);

      // 3 niveles con repisas de vidrio y tablas de madera individuales
      [0.75, 1.05, 1.36].forEach((y) => {
        const glassShelf = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.01, 0.5), glassShelfMat);
        glassShelf.position.set(0, y, 0);
        glassShelf.receiveShadow = true;
        group.add(glassShelf);

        [-0.21, 0.21].forEach((offsetX) => {
          const woodBoard = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.016, 0.42), tableBoardMat);
          woodBoard.position.set(offsetX, y + 0.012, 0);
          woodBoard.castShadow = true;
          woodBoard.receiveShadow = true;
          group.add(woodBoard);
        });
      });

      // Vidrio frontal sin bloquear raycasting de los postres
      const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.9), outerGlassMat);
      frontGlass.position.set(0, 1.18, 0.26);
      group.add(frontGlass);

      // Fila de 3 pantallas luminosas tipo menú colgantes e inclinadas sobre la Vitrina Normal
      const menuScreens = [
        {title:'COMBO 1',lines:['Croissant mixto','+ Cold brew','maracuyá'],price:'S/ 17.00'},
        {title:'COMBO 2',lines:['Torta chocolate','+ Carrot cake'],price:'S/ 17.00'},
        {title:'COMBO 3',lines:['Mil hojas','+ Alfajores','+ Croissant'],price:'S/ 17.00'}
      ];

      const screenGroup = new THREE.Group();
      screenGroup.position.set(0, 2.02, 0.04);

      const panelW = 0.255;
      const panelH = 0.34;
      const gap = 0.012;
      const totalW = menuScreens.length * panelW + (menuScreens.length - 1) * gap;
      const startX = -totalW / 2 + panelW / 2;

      menuScreens.forEach((cfg, i) => {
        const xPos = startX + i * (panelW + gap);

        // Soporte metálico negro superior estilo techo
        const pole = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.26, 0.022), blackFrameMat);
        pole.position.set(xPos, 0.25, -0.03);
        screenGroup.add(pole);

        const ceilingMount = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 0.06), blackFrameMat);
        ceilingMount.position.set(xPos, 0.38, -0.03);
        screenGroup.add(ceilingMount);

        // Marco negro de la pantalla
        const frame = new THREE.Mesh(new THREE.BoxGeometry(panelW, panelH, 0.022), blackFrameMat);
        frame.position.set(xPos, 0, 0);
        frame.rotation.x = 0.16;
        frame.castShadow = true;
        screenGroup.add(frame);

        // Pantalla frontal retroiluminada
        const tex = createMenuScreenTexture(cfg);
        const screenFace = new THREE.Mesh(
          new THREE.PlaneGeometry(panelW - 0.018, panelH - 0.018),
          new THREE.MeshStandardMaterial({
            map: tex,
            emissiveMap: tex,
            emissive: 0xffffff,
            emissiveIntensity: 0.45,
            roughness: 0.25
          })
        );
        screenFace.position.set(xPos, 0, 0.012);
        screenFace.rotation.x = 0.16;
        screenGroup.add(screenFace);

        // Cada pantalla es seleccionable mediante el mismo raycaster de los postres.
        const beverage = BEVERAGES[i];
        beverage.position = [-0.525 + xPos, 2.02, 0.04];
        const hitBox = new THREE.Mesh(
          new THREE.BoxGeometry(panelW, panelH, 0.065),
          new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
        );
        hitBox.position.set(xPos, 0, 0.04);
        hitBox.rotation.x = 0.16;
        hitBox.userData = { product: beverage, parentGroup: screenGroup };
        screenGroup.add(hitBox);
        hitboxes.push(hitBox);
      });
      // Cada pantalla tiene su propia área de interacción.
      screenGroup.userData.baseY = screenGroup.position.y;
      screenGroup.userData.isBeverageMenu = true;

      group.add(screenGroup);

      scene.add(group);
    }

    // 1. VITRINA REFRIGERADA VERTICAL (Derecha, x = 0.95)
    function buildRefrigeratedShowcaseRight() {
      const group = new THREE.Group();
      group.position.set(0.56, 0, 0);

      const perfMetalMat = new THREE.MeshStandardMaterial({
        map: createPerforatedMetalTexture(),
        metalness: 0.65,
        roughness: 0.35
      });
      const steelMat = new THREE.MeshStandardMaterial({
        color: 0xb0b7c0,
        metalness: 0.75,
        roughness: 0.25
      });
      const innerDeckMat = new THREE.MeshStandardMaterial({
        color: 0xd1d5db,
        metalness: 0.5,
        roughness: 0.3
      });
      const matteBlackMat = new THREE.MeshStandardMaterial({
        color: 0x18181b,
        roughness: 0.45,
        metalness: 0.3
      });
      const shelfGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0xd1fae5,
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        metalness: 0.1
      });
      const outerGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.09,
        roughness: 0.05,
        depthWrite: false
      });

      // Base inferior metálica perforada en acero inoxidable
      const lowerBase = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.36, 0.72), perfMetalMat);
      lowerBase.position.set(0, 0.18, 0);
      lowerBase.castShadow = true;
      lowerBase.receiveShadow = true;
      group.add(lowerBase);

      // Franja superior acero inoxidable
      const steelBand = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.10, 0.76), steelMat);
      steelBand.position.set(0, 0.41, 0);
      steelBand.castShadow = true;
      group.add(steelBand);

      // Piso interior refrigerado (Nivel 4 - Base)
      const innerDeck = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.02, 0.68), innerDeckMat);
      innerDeck.position.set(0, 0.465, 0);
      innerDeck.receiveShadow = true;
      group.add(innerDeck);

      // Columnas verticales negro mate
      const cols = [
        [-0.56, 1.12, 0.36],
        [0.56, 1.12, 0.36],
        [-0.56, 1.12, -0.36],
        [0.56, 1.12, -0.36]
      ];
      cols.forEach(([x, y, z]) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.32, 0.04), matteBlackMat);
        col.position.set(x, y, z);
        group.add(col);
      });

      // Techo negro mate
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.05, 0.76), matteBlackMat);
      roof.position.set(0, 1.78, 0);
      roof.castShadow = true;
      group.add(roof);

      // Tiras LED verticales interiores
      const ledMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xfffbeb,
        emissiveIntensity: 2.2
      });
      [-0.51, 0.51].forEach((x) => {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.015, 1.24, 0.015), ledMat);
        led.position.set(x, 1.12, 0.31);
        group.add(led);
      });

      // 3 repisas de vidrio (junto con la base inferior suman los 4 niveles de exhibición)
      [0.80, 1.13, 1.46].forEach((y) => {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.012, 0.66), shelfGlassMat);
        shelf.position.set(0, y, 0);
        shelf.receiveShadow = true;
        group.add(shelf);
      });

      // Vidrio frontal transparente
      const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.28), outerGlassMat);
      frontGlass.position.set(0, 1.12, 0.36);
      group.add(frontGlass);

      // Letrero superior negro tipo letterboard: "HELADOS: ARANDANO - LUCUMA"
      const signBoard = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.30, 0.035),
        new THREE.MeshStandardMaterial({ map: createLetterboardTexture(), roughness: 0.65 })
      );
      signBoard.position.set(0.18, 1.98, 0.10);
      signBoard.castShadow = true;
      group.add(signBoard);
      // Zona de clic sobre el letrero: abre la experiencia de helados.
      const icecreamHit = new THREE.Mesh(
        new THREE.BoxGeometry(0.59, 0.33, 0.09),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
      );
      icecreamHit.position.set(0.18, 1.98, 0.16);
      icecreamHit.userData = { isIcecreamSign: true };
      group.add(icecreamHit);
      hitboxes.push(icecreamHit);

      scene.add(group);
    }

    function buildAllProducts() {
      const whitePlateMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
      const clearPackMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.28,
        roughness: 0.1
      });

      DISPLAY_PRODUCTS.forEach((product) => {
        const itemGroup = new THREE.Group();
        itemGroup.position.set(...product.position);
        if (product.displayScale) itemGroup.scale.setScalar(product.displayScale);

        const bodyMat = new THREE.MeshStandardMaterial({ color: product.color, roughness: 0.6 });
        const accentMat = new THREE.MeshStandardMaterial({ color: product.accentColor, roughness: 0.45 });

        if (product.shape === 'cake-slice') {
          const plate = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.01, 0.24), whitePlateMat);
          plate.position.set(0, 0.005, 0);
          plate.receiveShadow = true;
          itemGroup.add(plate);

          const slice = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 3), bodyMat);
          slice.position.set(0, 0.05, 0);
          slice.castShadow = true;
          itemGroup.add(slice);

          const top = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.086, 0.012, 3), accentMat);
          top.position.set(0, 0.092, 0);
          itemGroup.add(top);

        } else if (product.shape === 'cup-dessert') {
          const plate = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.01, 0.20), whitePlateMat);
          plate.position.set(0, 0.005, 0);
          plate.receiveShadow = true;
          itemGroup.add(plate);

          const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.075, 20), bodyMat);
          cup.position.set(0, 0.045, 0);
          cup.castShadow = true;
          itemGroup.add(cup);

          const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.012, 20), accentMat);
          crown.position.set(0, 0.085, 0);
          itemGroup.add(crown);

        } else if (product.shape === 'roll-cake') {
          const plate = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.01, 0.22), whitePlateMat);
          plate.position.set(0, 0.005, 0);
          plate.receiveShadow = true;
          itemGroup.add(plate);

          const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 20), bodyMat);
          roll.rotation.z = Math.PI / 2;
          roll.position.set(0, 0.05, 0);
          roll.castShadow = true;
          itemGroup.add(roll);

        } else if (product.shape === 'dome-cake') {
          const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.065, 16), bodyMat);
          cake.position.set(0, 0.04, 0);
          cake.castShadow = true;
          itemGroup.add(cake);

          const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.08, 20), clearPackMat);
          dome.position.set(0, 0.045, 0);
          itemGroup.add(dome);

        } else if (product.shape === 'brownie-box') {
          const tray = new THREE.Mesh(
            new THREE.BoxGeometry(0.64, 0.07, 0.34),
            new THREE.MeshStandardMaterial({ color: 0xb07d4f, roughness: 0.75 })
          );
          tray.position.set(0, 0.04, 0);
          tray.castShadow = true;
          tray.receiveShadow = true;
          itemGroup.add(tray);

          const kraft = new THREE.Mesh(
            new THREE.BoxGeometry(0.60, 0.065, 0.30),
            new THREE.MeshStandardMaterial({ color: 0xd6b88d, roughness: 0.9 })
          );
          kraft.position.set(0, 0.045, 0);
          itemGroup.add(kraft);

          [-0.18, 0, 0.18].forEach((bx) => {
            const brownie = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.04, 0.18), bodyMat);
            brownie.position.set(bx, 0.065, 0);
            brownie.castShadow = true;
            itemGroup.add(brownie);
          });

        } else if (product.shape === 'millefeuille') {
          const pack = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.08, 0.18), clearPackMat);
          pack.position.set(0, 0.045, 0);
          itemGroup.add(pack);

          [0.02, 0.042, 0.064].forEach((ly) => {
            const layer = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.014, 0.12), bodyMat);
            layer.position.set(0, ly, 0);
            layer.castShadow = true;
            itemGroup.add(layer);
          });

          const sugar = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.004, 0.115), accentMat);
          sugar.position.set(0, 0.072, 0);
          itemGroup.add(sugar);

        } else if (product.shape === 'alfajor') {
          const pack = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.065, 0.18), clearPackMat);
          pack.position.set(0, 0.038, 0);
          itemGroup.add(pack);

          [[-0.032, 0.025, -0.02], [0.032, 0.03, 0.02]].forEach(([ax, ay, az]) => {
            const aGroup = new THREE.Group();
            aGroup.position.set(ax, ay, az);

            const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.01, 20), bodyMat);
            c1.position.y = -0.008;
            aGroup.add(c1);

            const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.008, 20), accentMat);
            aGroup.add(mid);

            const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.01, 20), bodyMat);
            c2.position.y = 0.008;
            aGroup.add(c2);

            itemGroup.add(aGroup);
          });
        }

        // Cartel frontal con nombre y precio en Soles (S/) para lectura directa en móvil
        const labelTex = createProductLabelTexture(product);
        const priceTag = new THREE.Mesh(
          new THREE.BoxGeometry(0.155, 0.072, 0.006),
          new THREE.MeshStandardMaterial({
            map: labelTex,
            emissiveMap: labelTex,
            emissive: 0xffffff,
            emissiveIntensity: 0.22,
            roughness: 0.35
          })
        );
        priceTag.position.set(0, 0.032, 0.132);
        priceTag.rotation.x = -0.22;
        itemGroup.add(priceTag);

        // Indicador táctil sutil (punto luminoso dorado) para guiar el primer toque en móvil
        const tapDot = new THREE.Mesh(
          new THREE.SphereGeometry(0.011, 10, 8),
          new THREE.MeshStandardMaterial({
            color: 0xfef3c7,
            emissive: 0xf59e0b,
            emissiveIntensity: 1.25,
            roughness: 0.2
          })
        );
        tapDot.position.set(0.088, 0.042, 0.132);
        tapDot.userData.isTapDot = true;
        itemGroup.add(tapDot);

        // Hitbox invisible amplia para facilitar el toque con el dedo en móviles
        const hitBox = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.18, 0.28),
          new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
        );
        hitBox.position.set(0, 0.06, 0.02);
        hitBox.userData = { product, parentGroup: itemGroup };
        itemGroup.add(hitBox);

        itemGroup.userData = {
          product,
          baseY: product.position[1]
        };

        scene.add(itemGroup);
        hitboxes.push(hitBox);
      });
    }

    function updatePointer(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }

    function onPointerMove(event) {
      if (event.pointerType === 'touch') return;
      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(hitboxes, false);
      const tooltip = document.getElementById('hover-tooltip');

      if (hits.length > 0) {
        if (hits[0].object.userData.isIcecreamSign) {
          state.hoveredGroup = null;
          document.body.style.cursor = 'pointer';
          document.getElementById('tooltip-name').textContent = 'Helados artesanales';
          document.getElementById('tooltip-price').textContent = 'Arándano · Lúcuma';
          tooltip.style.left = `${event.clientX}px`;
          tooltip.style.top = `${event.clientY - 12}px`;
          tooltip.classList.remove('hidden');
          return;
        }
        const parentGroup = hits[0].object.userData.parentGroup;
        const product = hits[0].object.userData.product || parentGroup.userData.product;

        state.hoveredGroup = parentGroup;
        state.hoveredBeverageId = product.showcase === 'Ofertas' ? product.id : null;
        document.body.style.cursor = 'pointer';
        document.getElementById('tooltip-name').textContent = product.name;
        document.getElementById('tooltip-price').textContent = (product.showcase==='Ofertas' && !product.price ? 'Próximamente' : `S/ ${product.price.toFixed(2)}`);
        tooltip.style.left = `${event.clientX}px`;
        tooltip.style.top = `${event.clientY - 12}px`;
        tooltip.classList.remove('hidden');
      } else {
        state.hoveredGroup = null;
        state.hoveredBeverageId = null;
        document.body.style.cursor = 'grab';
        tooltip.classList.add('hidden');
      }
    }

    function onCanvasClick(event) {
      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(hitboxes, false);
      if (hits.length > 0) {
        if (hits[0].object.userData.isIcecreamSign) {
          openIcecreamExperience();
          return;
        }
        const product = hits[0].object.userData.product;
        if (product && product.showcase === 'Ofertas') { openLiveCatalog('Combos'); return; }
        openProductDetail(product);
      } else if (state.selectedProduct) {
        closeProductDetail(false);
      }
    }


    function openIcecreamExperience() { if(window.dailyProducts){openLiveCatalog("Helados");return;}
      if (state.selectedProduct) closeProductDetail(false);
      document.getElementById('hover-tooltip').classList.add('hidden');
      // Acercamiento suave al letrero, conservando el sistema de cámara existente.
      state.cameraTargetPos.set(0.75, 2.10, 1.45);
      state.controlsTargetPos.set(0.74, 1.97, 0.1);
      state.isTransitioning = true;
      const modal = document.getElementById('icecream-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      requestAnimationFrame(() => {
        document.getElementById('icecream-card').classList.remove('scale-95', 'opacity-0');
        document.getElementById('icecream-card').classList.add('scale-100', 'opacity-100');
      });
    }

    function closeIcecreamExperience() {
      const modal = document.getElementById('icecream-modal');
      const card = document.getElementById('icecream-card');
      card.classList.remove('scale-100', 'opacity-100');
      card.classList.add('scale-95', 'opacity-0');
      setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }, 260);
      applyCameraPreset(state.currentPreset);
    }

    let selectedIcecreamFlavor = "arandano";
    let icecreamQty = 1;
    function selectIcecreamFlavor(flavor) {
      selectedIcecreamFlavor = flavor;
      const options = {
        arandano: ['Arándano', 'Helado artesanal de arándano, de perfil frutal y refrescante.'],
        lucuma: ['Lúcuma', 'Helado artesanal de lúcuma, de sabor tradicional peruano y textura cremosa.']
      };
      const item = options[flavor];
      if (!item) return;
      document.getElementById('icecream-selected-name').textContent = item[0];
      document.getElementById('icecream-selected-desc').textContent = item[1];
      document.querySelectorAll('[data-icecream-flavor]').forEach(btn => {
        const active = btn.dataset.icecreamFlavor === flavor;
        btn.classList.toggle('border-amber-800', active);
        btn.classList.toggle('bg-amber-50', active);
        btn.classList.toggle('shadow-lg', active);
        btn.classList.toggle('border-stone-200', !active);
        btn.classList.toggle('bg-white', !active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    // Fotografías públicas de referencia para visualizar el flujo de compra.
    // Posteriormente sustituibles por imágenes propias almacenadas en Supabase Storage.
    const DEMO_PRODUCT_PHOTOS = [
      ['chocolate', 'photo-1578985545062-69928b1d9587'],
      ['tres leches', 'photo-1464305795204-6f5bbfc7fb81'],
      ['limón', 'photo-1488477181946-6428a0291777'],
      ['tiramisú', 'photo-1571877227200-a0d98ea607e9'],
      ['cheesecake', 'photo-1533134242443-d4fd215305ad'],
      ['pionono', 'photo-1488477181946-6428a0291777'],
      ['helada', 'photo-1497034825429-c343d7c6a68f'],
      ['fudge', 'photo-1606313564200-e75d5e30476c'],
      ['lúcuma', 'photo-1578985545062-69928b1d9587'],
      ['brownie', 'photo-1606313564200-e75d5e30476c'],
      ['milhojas', 'photo-1488477181946-6428a0291777'],
      ['alfajor', 'photo-1509440159596-0249088772ff'],
      ['infusiones', 'photo-1544787219-7f47ccb76574'],
      ['capuccino', 'photo-1570968915860-54d5c301fa9f'],
      ['cold brew', 'photo-1517701604599-bb29b565090c'],
      ['frappé', 'photo-1572490122747-3968b75cc699']
    ];
    function updateProductPhoto(product) {
 if(product.image_url){const img=document.getElementById("detail-photo");img.src=product.image_url;img.alt=product.name;document.getElementById("detail-photo-wrap").classList.remove("is-fallback");return;}
      const wrap = document.getElementById('detail-photo-wrap');
      const img = document.getElementById('detail-photo');
      const name = product.name.toLocaleLowerCase('es');
      const photoId = DEMO_PRODUCT_PHOTOS.find(([keyword]) => name.includes(keyword))?.[1] || 'photo-1488477181946-6428a0291777';
      wrap.classList.remove('is-fallback');
      img.alt = `Fotografía referencial de ${product.name}`;
      img.onerror = () => wrap.classList.add('is-fallback');
      img.src = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1000&q=82`;
    }


    // Menú real de la fotografía manuscrita del cliente. Imágenes provisionales.
    const DRINKS_CATALOG = [
      {id:'americano',name:'Americano',category:'Calientes',sizes:[['8 oz',6],['12 oz',8]],photo:'photo-1509042239860-f550ce710b93'},
      {id:'infusion',name:'Infusión',category:'Calientes',sizes:[['8 oz',5],['12 oz',7]],photo:'photo-1544787219-7f47ccb76574'},
      {id:'cappuccino',name:'Cappuccino',category:'Calientes',sizes:[['8 oz',8],['12 oz',10]],photo:'photo-1570968915860-54d5c301fa9f'},
      {id:'moka-cappuccino',name:'Moka Cappuccino',category:'Calientes',sizes:[['8 oz',9],['12 oz',11]],photo:'photo-1572490122747-3968b75cc699'},
      {id:'ice-tea',name:'Ice Tea',category:'Frías',sizes:[['12 oz',7],['16 oz',9]],photo:'photo-1556679343-c7306c1976bc'},
      {id:'ice-americano',name:'Ice Americano',category:'Frías',sizes:[['12 oz',8],['16 oz',10]],photo:'photo-1517701604599-bb29b565090c'},
      {id:'ice-latte',name:'Ice Latte',category:'Frías',sizes:[['12 oz',10],['16 oz',12]],photo:'photo-1461023058943-07fcbe16d735'},
      {id:'ice-moka-latte',name:'Ice Moka Latte',category:'Frías',sizes:[['12 oz',11],['16 oz',13]],photo:'photo-1572490122747-3968b75cc699'},
      {id:'coldbrew-maracuya',name:'Cold Brew de Maracuyá',category:'Frías',sizes:[['12 oz',11],['16 oz',13]],photo:'photo-1517701604599-bb29b565090c'}
    ];
    function openDrinksMenu(){
      if(state.selectedProduct) closeProductDetail(false);
      const modal=document.getElementById('drinks-modal');
      modal.classList.add('active');
      document.body.style.overflow='hidden';
    }
    function closeDrinksMenu(){
      document.getElementById('drinks-modal').classList.remove('active');
      document.body.style.overflow='';
    }
    function drinkPhoto(d, width=450){return 'https://images.unsplash.com/'+d.photo+'?auto=format&fit=crop&w='+width+'&q=75'}
    function renderDrinksMenu(){ if(window.dailyProducts){openLiveCatalog("Bebidas");return;}
      const root=document.getElementById('drinks-content');root.innerHTML='';
      document.getElementById('drinks-title').textContent='Nuestra carta de bebidas';
      document.querySelector('.drinks-subtitle').textContent='Toca una bebida para ver sus detalles';
      for(const category of ['Frías','Calientes']){
        const heading=document.createElement('h3');heading.className='drinks-section-title';heading.textContent=category==='Frías'?'BEBIDAS FRÍAS':'BEBIDAS CALIENTES';root.appendChild(heading);
        const grid=document.createElement('div');grid.className='drinks-grid';
        DRINKS_CATALOG.filter(d=>d.category===category).forEach(d=>{
          const card=document.createElement('button');card.type='button';card.className='drink-card';card.setAttribute('aria-label','Ver '+d.name);
          const photo=document.createElement('img');photo.className='drink-photo';photo.alt=d.name;photo.loading='lazy';photo.src=drinkPhoto(d,200);card.appendChild(photo);
          const info=document.createElement('div');info.className='drink-info';
          const name=document.createElement('div');name.className='drink-name';name.textContent=d.name;info.appendChild(name);
          d.sizes.forEach(([size,price])=>{const line=document.createElement('div');line.className='drink-price-row';const label=document.createElement('span');label.textContent=size;const amount=document.createElement('span');amount.textContent='S/ '+price.toFixed(2);line.append(label,amount);info.appendChild(line)});
          const hint=document.createElement('div');hint.className='drink-hint';hint.textContent='Ver bebida ›';info.appendChild(hint);
          card.appendChild(info);card.addEventListener('click',()=>showDrinkDetail(d));grid.appendChild(card);
        });root.appendChild(grid);
      }
      root.closest('.drinks-sheet').scrollTop=0;
    }
    function showDrinkDetail(d){
      const root=document.getElementById('drinks-content');root.innerHTML='';
      document.getElementById('drinks-title').textContent=d.name;
      document.querySelector('.drinks-subtitle').textContent='Selecciona el tamaño y agrégalo a tu pedido';
      const detail=document.createElement('div');detail.className='drink-detail';
      const back=document.createElement('button');back.type='button';back.className='drink-back';back.textContent='← Volver a la carta';back.onclick=renderDrinksMenu;detail.appendChild(back);
      const photo=document.createElement('img');photo.className='drink-detail-photo';photo.alt='Fotografía referencial de '+d.name;photo.src=drinkPhoto(d,700);detail.appendChild(photo);
      const title=document.createElement('h3');title.textContent=d.name;detail.appendChild(title);
      const desc=document.createElement('p');desc.className='drink-detail-desc';desc.textContent=(d.category==='Frías'?'Bebida fría':'Bebida caliente')+' preparada al momento. Fotografía referencial de la maqueta.';detail.appendChild(desc);
      const label=document.createElement('div');label.className='drink-detail-label';label.textContent='Presentación';detail.appendChild(label);
      const sizes=document.createElement('div');sizes.className='drink-detail-sizes';detail.appendChild(sizes);
      let selected=0,qty=1;
      const bottom=document.createElement('div');bottom.className='drink-detail-bottom';
      const total=document.createElement('strong');total.className='drink-detail-total';
      const counter=document.createElement('div');counter.className='drink-detail-qty';
      const minus=document.createElement('button');minus.type='button';minus.textContent='−';minus.setAttribute('aria-label','Disminuir cantidad');
      const number=document.createElement('strong');number.textContent='1';
      const plus=document.createElement('button');plus.type='button';plus.textContent='+';plus.setAttribute('aria-label','Aumentar cantidad');
      counter.append(minus,number,plus);bottom.append(total,counter);detail.appendChild(bottom);
      const add=document.createElement('button');add.type='button';add.className='drink-detail-add';detail.appendChild(add);
      const refresh=()=>{number.textContent=qty;total.textContent='S/ '+(d.sizes[selected][1]*qty).toFixed(2);add.textContent='＋ Agregar al pedido · S/ '+(d.sizes[selected][1]*qty).toFixed(2);[...sizes.children].forEach((b,i)=>b.classList.toggle('active',i===selected))};
      d.sizes.forEach(([size,price],i)=>{const b=document.createElement('button');b.type='button';b.className='drink-detail-size';b.textContent=size+' · S/ '+price.toFixed(2);b.onclick=()=>{selected=i;refresh()};sizes.appendChild(b)});
      minus.onclick=()=>{qty=Math.max(1,qty-1);refresh()};plus.onclick=()=>{qty++;refresh()};
      add.onclick=()=>{const [size,price]=d.sizes[selected],id='bebida-'+d.id+'-'+size.replace(/\s/g,'');const existing=state.cart.find(item=>item.id===id);if(existing)existing.qty+=qty;else state.cart.push({id,name:d.name+' ('+size+')',price,qty});updateCartUI();showToast(qty+' × '+d.name+' '+size+' agregado al pedido')};
      root.appendChild(detail);refresh();root.closest('.drinks-sheet').scrollTop=0;
    }

    // Sincronización: el panel comienza a elevarse MIENTRAS la cámara se acerca.
    // Se cancela una animación anterior si se selecciona otro producto.
    let detailRevealToken = 0;
    function revealDetailAfterCamera(product) {
      const token = ++detailRevealToken;
      const panel = document.getElementById('dessert-detail-panel');
      panel.classList.remove('detail-rising');
      panel.classList.add('hidden');
      // Renderizar primero el panel fuera de la pantalla para que la transición
      // no salte al estado final al quitar la clase Tailwind `hidden`.
      requestAnimationFrame(() => {
        if (token !== detailRevealToken || state.selectedProduct !== product) return;
        panel.classList.remove('hidden');
        panel.classList.remove('detail-rising');
        requestAnimationFrame(() => {
          if (token !== detailRevealToken || state.selectedProduct !== product) return;
          // 140 ms después de iniciar el enfoque: ambos movimientos se solapan.
          setTimeout(() => {
            if (token === detailRevealToken && state.selectedProduct === product) {
              panel.classList.add('detail-rising');
            }
          }, 140);
        });
      });
    }

    function openProductDetail(product) {
      state.selectedProduct = product;
      state.currentQty = 1;
      updateProductPhoto(product);

      document.getElementById('detail-showcase').textContent = product.showcase;
      document.getElementById('detail-level').textContent = product.level;
      document.getElementById('detail-title').textContent = product.name;
      document.getElementById('detail-desc').textContent = product.description;
      document.getElementById('detail-price').textContent = `S/ ${product.price.toFixed(2)}`;
      document.getElementById('detail-qty').textContent = '1';
      updateAddButtonLabel();

      const ingContainer = document.getElementById('detail-ingredients');
      ingContainer.innerHTML = '';
      product.ingredients.forEach((ing) => {
        const chip = document.createElement('span');
        chip.className = 'text-[11px] bg-white border border-stone-200 text-stone-700 px-2.5 py-1 rounded-full';
        chip.textContent = ing;
        ingContainer.appendChild(chip);
      });

      if (!isPortraitScreen()) {
        detailRevealToken++;
        document.getElementById('dessert-detail-panel').classList.remove('detail-rising');
        document.getElementById('dessert-detail-panel').classList.remove('hidden');
      }
      if (isPortraitScreen()) {
        document.getElementById('camera-nav').classList.add('opacity-0', 'pointer-events-none');
        document.body.classList.add('product-detail-open');
      }

      focusProductCamera(product);
      if (isPortraitScreen()) revealDetailAfterCamera(product);
    }

    function closeProductDetail(restorePreset = true) {
      detailRevealToken++;
      state.selectedProduct = null;
      document.getElementById('dessert-detail-panel').classList.remove('detail-rising');
      document.getElementById('dessert-detail-panel').classList.add('hidden');
      document.getElementById('camera-nav').classList.remove('opacity-0', 'pointer-events-none');
      document.body.classList.remove('product-detail-open');
      if (restorePreset) {
        applyCameraPreset(state.currentPreset);
      }
    }

    function updateAddButtonLabel() {
      if (!state.selectedProduct) return;
      const subtotal = (state.selectedProduct.price * state.currentQty).toFixed(2);
      document.getElementById('add-to-cart-label').textContent = `Agregar al pedido • S/ ${subtotal}`;
    }

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);

      const pendingIntro = intro;
      if (state.selectedProduct) {
        focusProductCamera(state.selectedProduct);
      } else {
        applyCameraPreset(state.currentPreset);
      }
      if (pendingIntro) { intro = { from: camera.position.clone(), start: pendingIntro.start }; state.isTransitioning = false; }
      controls.maxDistance = Math.max(6.5, state.cameraTargetPos.z * 1.8);
    }

    function animate() {
      requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (intro) {
        if (!document.getElementById('christmas-welcome')?.open) {
          if (intro.start === null) intro.start = performance.now();
          const t = Math.min(1, (performance.now() - intro.start) / 2800);
          const eased = t * t * (3 - 2 * t);
          camera.position.lerpVectors(intro.from, state.cameraTargetPos, eased);
          if (t === 1) { camera.position.copy(state.cameraTargetPos); intro = null; state.isTransitioning = true; }
        }
      } else if (state.isTransitioning) {
        camera.position.lerp(state.cameraTargetPos, 0.08);
        controls.target.lerp(state.controlsTargetPos, 0.08);
        if (
          camera.position.distanceTo(state.cameraTargetPos) < 0.015 &&
          controls.target.distanceTo(state.controlsTargetPos) < 0.015
        ) {
          state.isTransitioning = false;
        }
      }

      hitboxes.forEach((hb) => {
        if (hb.userData.isIcecreamSign) return;
        if (hb.userData.parentGroup.userData.isBeverageMenu) {
          const selected = state.selectedProduct?.id === hb.userData.product.id;
          const hovered = state.hoveredGroup === hb.userData.parentGroup &&
            state.hoveredBeverageId === hb.userData.product.id;
          const target = selected ? 1.07 : hovered ? 1.04 : 1;
          hb.scale.x += (target - hb.scale.x) * 0.14;
          hb.scale.y += (target - hb.scale.y) * 0.14;
          return;
        }
        const group = hb.userData.parentGroup;
        const product = group.userData.product;
        const isSelected = state.selectedProduct && state.selectedProduct.id === product.id;
        const isHovered = state.hoveredGroup === group;

        const targetScale = isSelected ? 1.12 : isHovered ? 1.07 : 1.0;
        const targetY = isSelected
          ? group.userData.baseY + 0.025 + Math.sin(elapsed * 3.5) * 0.006
          : isHovered
          ? group.userData.baseY + 0.015
          : group.userData.baseY;

        group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
        group.position.y += (targetY - group.position.y) * 0.15;

        const tapDot = group.children.find((c) => c.userData && c.userData.isTapDot);
        if (tapDot) {
          const pulse = 1 + Math.sin(elapsed * 3.2 + group.position.x * 4) * 0.18;
          tapDot.scale.setScalar(isSelected ? 1.35 : pulse);
        }
      });

      controls.update();
      renderer.render(scene, camera);
    }

    function showToast(msg) {
      const toast = document.getElementById('toast-notification');
      document.getElementById('toast-message').textContent = msg;
      toast.classList.remove('hidden');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
      }, 2400);
    }

    function updateCartUI() {
      const container = document.getElementById('cart-items-container');
      const emptyMsg = document.getElementById('empty-cart-msg');
      const badge = document.getElementById('cart-badge');
      const headerTotal = document.getElementById('header-total');
      const subtotalEl = document.getElementById('cart-subtotal');
      const totalEl = document.getElementById('cart-total');
      const waLink = document.getElementById('whatsapp-order-link');

      const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
      const totalAmount = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const hasPendingPrices = state.cart.some(item => item.pricePending);

      badge.textContent = String(totalQty);
      headerTotal.textContent = `S/ ${totalAmount.toFixed(2)}${hasPendingPrices ? " + pendiente" : ""}`;
      subtotalEl.textContent = `S/ ${totalAmount.toFixed(2)}${hasPendingPrices ? " + pendiente" : ""}`;
      totalEl.textContent = `S/ ${totalAmount.toFixed(2)}${hasPendingPrices ? " + helados por cotizar" : ""}`;

      Array.from(container.children).forEach((child) => {
        if (child.id !== 'empty-cart-msg') child.remove();
      });

      if (state.cart.length === 0) {
        emptyMsg.classList.remove('hidden');
        waLink.setAttribute('aria-disabled', 'true');
        waLink.href = '#';
        return;
      }

      emptyMsg.classList.add('hidden');
      waLink.setAttribute('aria-disabled', 'false');

      state.cart.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'bg-white border border-stone-200/80 rounded-2xl p-3.5 shadow-2xs flex items-center justify-between gap-3';
        card.innerHTML = `
          <div class="min-w-0 flex-1">
            <h4 class="font-semibold text-sm text-stone-900 truncate">${String(item.name).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</h4>
            <p class="text-xs text-stone-500">${item.pricePending ? 'Precio por confirmar' : 'S/ '+item.price.toFixed(2)+' c/u'}</p>
          </div>
          <div class="flex items-center gap-2">
            <div class="flex items-center bg-stone-100 rounded-xl p-0.5">
              <button data-idx="${idx}" type="button" class="cart-dec w-8 h-8 rounded-lg hover:bg-white text-stone-700 font-bold text-base">−</button>
              <span class="w-7 text-center text-xs font-bold">${item.qty}</span>
              <button data-idx="${idx}" type="button" class="cart-inc w-8 h-8 rounded-lg hover:bg-white text-stone-700 font-bold text-base">+</button>
            </div>
            <span class="text-xs font-bold text-amber-950 w-16 text-right">${item.pricePending ? "Pendiente" : "S/ "+(item.price * item.qty).toFixed(2)}</span>
          </div>
        `;
        container.appendChild(card);
      });

      container.querySelectorAll('.cart-inc').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.idx);
          state.cart[i].qty += 1;
          updateCartUI();
        });
      });

      container.querySelectorAll('.cart-dec').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.idx);
          if (state.cart[i].qty > 1) {
            state.cart[i].qty -= 1;
          } else {
            state.cart.splice(i, 1);
          }
          updateCartUI();
        });
      });

      let message = 'Hola *La Tarta*, quiero hacer el siguiente pedido desde la vitrina 3D:\n\n';
      state.cart.forEach((item) => {
        message += `• ${item.qty}x ${item.name} — S/ ${(item.price * item.qty).toFixed(2)}\n`;
      });
      message += `\n*Subtotal / Total: S/ ${totalAmount.toFixed(2)}*`;

      if (hasPendingPrices) message += "\n*Precio de helados por confirmar*";
      waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    }

    function setupUI() {
      renderDrinksMenu();
      document.getElementById('drinks-close').addEventListener('click',closeDrinksMenu);
      document.getElementById('drinks-modal').addEventListener('click',e=>{if(e.target.id==='drinks-modal')closeDrinksMenu()});
      document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrinksMenu()});
      const dessertNav = document.getElementById('dessert-nav');
      const mainButtons = [...document.querySelectorAll('.main-nav-btn')];
      const subButtons = [...dessertNav.querySelectorAll('button')];
      function positionDessertNav(){
        dessertNav.style.setProperty('--dessert-nav-bottom', (window.innerHeight - document.getElementById('camera-nav').getBoundingClientRect().top + 38) + 'px');
      }
      window.addEventListener('resize', positionDessertNav);
      if(window.ResizeObserver) new ResizeObserver(positionDessertNav).observe(document.getElementById('camera-nav'));
      const navTrack=document.querySelector('#camera-nav>div');
      const curve=document.createElementNS('http://www.w3.org/2000/svg','svg');
      curve.setAttribute('class','curve-bg');curve.setAttribute('aria-hidden','true');
      const curvePath=document.createElementNS('http://www.w3.org/2000/svg','path');curvePath.setAttribute('fill','#fffdf8');curve.append(curvePath);navTrack.prepend(curve);
      let curveCenter=1/6,curveFrame=0;
      function drawCurve(){const w=navTrack.clientWidth,h=navTrack.clientHeight;if(!w||!h)return;const x=w*curveCenter,r=Math.min(32,w/9);curve.setAttribute('viewBox',`0 0 ${w} ${h}`);curvePath.setAttribute('d',`M 18 0 H ${x-r} C ${x-r*.55} 0 ${x-r*.65} 25 ${x} 25 C ${x+r*.65} 25 ${x+r*.55} 0 ${x+r} 0 H ${w-18} Q ${w} 0 ${w} 18 V ${h-18} Q ${w} ${h} ${w-18} ${h} H 18 Q 0 ${h} 0 ${h-18} V 18 Q 0 0 18 0 Z`);}
      function moveCurve(key){cancelAnimationFrame(curveFrame);const start=curveCenter,end=(mainButtons.findIndex(b=>b.dataset.main===key)+.5)/3,t0=performance.now();function tick(t){const p=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(t-t0)/420);curveCenter=start+(end-start)*(1-Math.pow(1-p,3));drawCurve();if(p<1)curveFrame=requestAnimationFrame(tick);}curveFrame=requestAnimationFrame(tick);}
      window.addEventListener('resize',drawCurve);drawCurve();
      function selectMain(key){
        moveCurve(key);
        mainButtons.forEach(b=>{b.classList.toggle('active',b.dataset.main===key);b.setAttribute('aria-pressed',String(b.dataset.main===key));});
        dessertNav.hidden=key!=='desserts';
        mainButtons[1].setAttribute('aria-expanded',String(key==='desserts'));
        if(key==='desserts')positionDessertNav();
      }
      mainButtons.forEach(btn=>btn.addEventListener('click',()=>{
        closeProductDetail(false);
        const key=btn.dataset.main;
        if(key==='desserts' && !dessertNav.hidden){dessertNav.hidden=true;btn.setAttribute('aria-expanded','false');return;}
        selectMain(key);
        if(key==='overview'){subButtons.forEach(b=>b.classList.remove('active'));applyCameraPreset('overview');}
        if(key==='drinks'){openLiveCatalog('Bebidas');}
      }));
      subButtons.forEach(btn=>btn.addEventListener('click',()=>{
        closeProductDetail(false);
        subButtons.forEach(b=>b.classList.toggle('active',b===btn));
        if(btn.dataset.view==='icecream')openIcecreamExperience();
        else applyCameraPreset(btn.dataset.view);
      }));
      selectMain('overview');

      document.getElementById('close-detail-btn').addEventListener('click', () => closeProductDetail(true));

      document.getElementById('qty-minus').addEventListener('click', () => {
        if (state.currentQty > 1) {
          state.currentQty -= 1;
          document.getElementById('detail-qty').textContent = String(state.currentQty);
          updateAddButtonLabel();
        }
      });

      document.getElementById('qty-plus').addEventListener('click', () => {
        state.currentQty += 1;
        document.getElementById('detail-qty').textContent = String(state.currentQty);
        updateAddButtonLabel();
      });

      document.getElementById('add-to-cart-btn').addEventListener('click', () => {
        if (!state.selectedProduct) return;
        const existing = state.cart.find((c) => c.id === state.selectedProduct.id);
        const live=window.dailyProducts?.find(p=>p.id===state.selectedProduct.id);
        if(!live || (existing?.qty||0)+state.currentQty>live.stock){showToast('Stock insuficiente');return;}
        if (existing) {
          existing.qty += state.currentQty;
        } else {
          state.cart.push({
            id: state.selectedProduct.id,
            name: state.selectedProduct.name,
            price: state.selectedProduct.price,
            qty: state.currentQty
          });
        }
        updateCartUI();
        showToast(`${state.currentQty}x ${state.selectedProduct.name} agregado`);
        closeProductDetail(true);
      });

      const cartDrawer = document.getElementById('cart-drawer');
      const backdrop = document.getElementById('cart-drawer-backdrop');

      const openCart = () => {
        backdrop.classList.remove('hidden');
        cartDrawer.classList.remove('translate-x-full');
      };

      const closeCart = () => {
        backdrop.classList.add('hidden');
        cartDrawer.classList.add('translate-x-full');
      };

      document.getElementById('open-cart-btn').addEventListener('click', openCart);
      document.getElementById('close-cart-btn').addEventListener('click', closeCart);
      backdrop.addEventListener('click', closeCart);
    }

    async function loadLiveProducts(db) {
 const [a,b]=await Promise.all([db.from("products").select("*").eq("active",true).eq("daily",true),db.from("layouts").select("shelves").eq("id","current").single()]);if(a.error||b.error)throw Error(a.error?.message||b.error?.message);
 const available=a.data.filter(p=>p.price!==null&&p.stock>0); const map=new Map(available.map(p=>[p.id,p]));
 DISPLAY_PRODUCTS=Object.entries(b.data.shelves).flatMap(([v,rows])=>rows.flatMap((row,i)=>row.flatMap((id,j)=>{const p=map.get(id);if(!p)return [];return [{...p,price:Number(p.price),ingredients:[],accentColor:p.accent_color,showcase:v==="normal"?"Vitrina Normal":"Vitrina Refrigerada",level:"Piso "+(i+1),position:[(v==="normal"?-.525:.56)+((j+.5)/row.length-.5)*.98,(v==="normal"?[1.38,1.07,.77]:[1.48,1.15,.82,.50])[i],.05],displayScale:Math.min(.95,3/row.length)}]})));

 // If no shelf has been configured, arrange available desserts automatically.
 if(!DISPLAY_PRODUCTS.length && Object.values(b.data.shelves).every(rows=>rows.every(row=>row.every(id=>!id)))){
 const desserts=available.filter(p=>!p.category.toLowerCase().startsWith('bebidas')&&!p.category.toLowerCase().startsWith('helados'));
 DISPLAY_PRODUCTS=desserts.slice(0,21).map((p,k)=>{const normal=k<9;const i=normal?Math.floor(k/3):Math.floor((k-9)/3);const j=normal?k%3:(k-9)%3;return {...p,price:Number(p.price),ingredients:[],accentColor:p.accent_color,showcase:normal?'Vitrina Normal':'Vitrina Refrigerada',level:'Piso '+(i+1),position:[(normal?-.525:.56)+(j-1)*.30,(normal?[1.38,1.07,.77]:[1.48,1.15,.82,.50])[i],.05],displayScale:.85}});
 }
 window.dailyProducts=available;
    }

    function refreshProductMeshes() {
      const geometries=new Set(), materials=new Set(), textures=new Set();
      for(let i=hitboxes.length-1;i>=0;i--){
        const hb=hitboxes[i], group=hb.userData.parentGroup;
        if(!group || !group.userData.product || group.userData.isBeverageMenu) continue;
        scene.remove(group); hitboxes.splice(i,1);
        group.traverse(obj=>{
          if(obj.geometry) geometries.add(obj.geometry);
          if(obj.material) for(const mat of [].concat(obj.material)){
            materials.add(mat); if(mat.map) textures.add(mat.map); if(mat.emissiveMap) textures.add(mat.emissiveMap);
          }
        });
      }
      textures.forEach(x=>x.dispose()); materials.forEach(x=>x.dispose()); geometries.forEach(x=>x.dispose());
      state.hoveredGroup=null;
      buildAllProducts();
    }

    function startCartaRealtime(db){
      let timer, running=false, pending=false;
      async function refresh(){
        if(running){pending=true;return;}
        running=true;
        try{
          const before=JSON.stringify(DISPLAY_PRODUCTS), catalogBefore=JSON.stringify(window.dailyProducts);
          await loadLiveProducts(db);
          if(before!==JSON.stringify(DISPLAY_PRODUCTS)){
            if(state.selectedProduct && !state.selectedProduct.showcase?.includes('Bebida')) closeProductDetail(false);
            refreshProductMeshes();
          }
          if(catalogBefore!==JSON.stringify(window.dailyProducts)){
            const map=new Map(window.dailyProducts.map(p=>[p.id,p]));
            const oldCart=JSON.stringify(state.cart);
            state.cart=state.cart.flatMap(item=>{const p=map.get(item.id);return p?[{...item,name:p.name,price:Number(p.price),qty:Math.min(item.qty,p.stock)}]:[];});
            if(oldCart!==JSON.stringify(state.cart)){updateCartUI();showToast('Tu pedido se actualizó por cambios de precio o disponibilidad');}
            const dialog=document.getElementById('live-catalog');
            if(dialog?.open) openLiveCatalog(dialog.dataset.category);
          }
        }catch(e){console.warn('No se pudo sincronizar la carta',e);}
        finally{running=false;if(pending){pending=false;schedule();}}
      }
      function schedule(){clearTimeout(timer);timer=setTimeout(refresh,350);}
      db.channel('la-tarta-carta-realtime')
        .on('postgres_changes',{event:'*',schema:'public',table:'products'},schedule)
        .on('postgres_changes',{event:'*',schema:'public',table:'layouts'},schedule)
        .subscribe(status=>{if(status==='SUBSCRIBED')schedule();});
      window.addEventListener('online',schedule);
      document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
      setInterval(()=>{if(!document.hidden)schedule();},30000);
    }

    window.addEventListener('DOMContentLoaded', async () => {
 let db;
 try {
 for(let i=0;i<40&&!window.tartaDB;i++)await new Promise(r=>setTimeout(r,50));
 db=window.tartaDB; if(!db)throw Error("Configura Supabase");
 await loadLiveProducts(db);
 }catch(e){DISPLAY_PRODUCTS=[];window.dailyProducts=[];alert("No se pudo cargar la carta: "+e.message);}

      document.querySelectorAll('[data-icecream-flavor]').forEach(btn => btn.addEventListener('click', () => selectIcecreamFlavor(btn.dataset.icecreamFlavor)));
      document.getElementById('close-icecream').addEventListener('click', closeIcecreamExperience);
      document.getElementById('icecream-return').addEventListener('click', closeIcecreamExperience);
      document.getElementById('icecream-modal').addEventListener('click', (event) => {
        if (event.target.id === 'icecream-modal') closeIcecreamExperience();
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !document.getElementById('icecream-modal').classList.contains('hidden')) closeIcecreamExperience();
      });
      document.getElementById('icecream-minus').addEventListener('click', () => {icecreamQty=Math.max(1,icecreamQty-1);document.getElementById('icecream-qty').textContent=icecreamQty;});
      document.getElementById('icecream-plus').addEventListener('click', () => {icecreamQty++;document.getElementById('icecream-qty').textContent=icecreamQty;});
      document.getElementById('icecream-add-cart').addEventListener('click', () => {
        const flavor = selectedIcecreamFlavor === 'arandano' ? 'Arándano' : 'Lúcuma';
        const id = 'helado-' + selectedIcecreamFlavor;
        const existing = state.cart.find(item => item.id === id);
        if (existing) existing.qty += icecreamQty;
        else state.cart.push({id, name:'Helado de '+flavor+' (presentación única)', price:0, pricePending:true, qty:icecreamQty});
        updateCartUI();
        showToast(icecreamQty+'x Helado de '+flavor+' agregado al carrito');
        closeIcecreamExperience();
      });
      selectIcecreamFlavor('arandano');
      initScene();
      setupUI();
      updateCartUI();
      animate();
      if(db) startCartaRealtime(db);
      const link=document.getElementById('whatsapp-order-link');link.textContent='Confirmar pedido';link.addEventListener('click',async e=>{e.preventDefault();if(!state.cart.length)return;link.style.pointerEvents='none';try{const r=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cart:state.cart.map(({id,qty})=>({id,qty}))})});const data=await r.json();if(!r.ok)throw Error(data.error||'Error');const total=document.getElementById('cart-total').textContent;state.cart=[];updateCartUI();document.getElementById('close-cart-btn').click();showOrderSuccess(total)}catch(e){showToast('No se pudo registrar el pedido: '+e.message)}finally{link.style.pointerEvents=''}});
      
    });
  
function openLiveCatalog(category){
 const old=document.getElementById('live-catalog');if(old)old.remove();
 const dialog=document.createElement('dialog');dialog.id='live-catalog';dialog.dataset.category=category;dialog.style.cssText='max-width:92vw;width:480px;max-height:80dvh;overflow:auto;padding:22px;border-radius:16px;background:#fffaf2;color:#39271d';
 const close=document.createElement('button');close.textContent='Cerrar ×';close.style.cssText='float:right;padding:8px';close.onclick=()=>dialog.close();dialog.append(close);dialog.onclose=()=>dialog.remove();
 const title=document.createElement('h2');title.textContent=category==='Todos'?'Carta del día':category;title.style.cssText='font-size:22px;font-weight:bold;margin-bottom:20px';dialog.append(title);
 const products=(window.dailyProducts||[]).filter(p=>category==='Todos'||p.category.toLowerCase().startsWith(category.toLowerCase()));
 if(!products.length){const empty=document.createElement('p');empty.textContent='No hay productos disponibles en esta sección.';dialog.append(empty)}
 for(const p of products){const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid #ddd';if(p.image_url){const im=document.createElement('img');im.src=p.image_url;im.alt=p.name;im.style.cssText='width:72px;height:72px;object-fit:cover;border-radius:8px';row.append(im)}const label=document.createElement('span');label.style.flex='1';label.textContent=p.name+' · S/ '+Number(p.price).toFixed(2);row.append(label);const add=document.createElement('button');add.textContent='Agregar';add.style.cssText='background:#79563e;color:white;padding:9px;border-radius:8px';add.onclick=()=>{const x=state.cart.find(x=>x.id===p.id);if((x?.qty||0)>=p.stock){showToast('Stock máximo alcanzado');return}if(x)x.qty++;else state.cart.push({id:p.id,name:p.name,price:Number(p.price),qty:1});updateCartUI();showToast('Agregado al pedido')};row.append(add);dialog.append(row)}document.body.append(dialog);dialog.showModal();
}

function showOrderSuccess(total) {
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label','Pedido recibido');
  dialog.style.cssText='position:fixed;inset:0;margin:auto;width:min(90vw,360px);max-height:90dvh;overflow:auto;border:0;border-radius:22px;padding:28px;background:#faf6ef;color:#493426;text-align:center;box-shadow:0 20px 70px #0005;';
  dialog.innerHTML='<div style="font-size:38px;color:#39754c">✓</div><h2 style="font-size:24px;font-weight:700;margin:10px 0">¡Pedido recibido!</h2><p>Gracias por elegir La Tarta. Hemos recibido tu pedido correctamente.</p><p style="margin-top:20px;color:#786654">Total del pedido</p><strong style="font-size:25px" data-total></strong><button style="display:block;width:100%;margin-top:22px;padding:13px;background:#74533e;color:white;border-radius:12px">Seguir explorando</button>';
  dialog.querySelector('[data-total]').textContent=total;
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog); dialog.showModal();
}
