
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
        id: 'croissant-mixto', name: 'Croissant mixto', price: 10, showcase: 'Vitrina Normal', level: 'Nivel Superior', description: 'Croissant con jamón y queso.', ingredients: ['Croissant','Jamón','Queso'], shape: 'croissant', color: '#c58a40', accentColor: '#f1c36b', position: [-.525,1.385,0]
      },
      {
        id: 'croissant-clasico', name: 'Croissant', price: 6, showcase: 'Vitrina Normal', level: 'Nivel Medio', description: 'Croissant clásico de mantequilla.', ingredients: ['Harina','Mantequilla'], shape: 'croissant', color: '#c58a40', accentColor: '#f1c36b', position: [-.525,1.075,0]
      },
      {
        id: 'milhojas-de-manjar', name: 'Mil hojas', price: 5, showcase: 'Vitrina Normal', level: 'Nivel Inferior', description: 'Hojaldre con manjar.', ingredients: ['Hojaldre','Manjar'], shape: 'millefeuille', color: '#e6b87d', accentColor: '#ffffff', position: [-.735,.795,0]
      },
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
        position: [-0.315, 0.795, 0]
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
        position: [REFRIGERATED_X[row.length][columnIndex]+.20, REFRIGERATED_HEIGHTS[rowIndex], 0.05],
        displayScale: row.length === 4 ? 0.76 : 0.92,
        displayInstance: `fridge-${rowIndex + 1}-${columnIndex + 1}`
      }))),
      ...DRY_PRODUCTS
    ];

    const CAMERA_PRESETS = {
      overview:     { pos: [-0.30, 1.25, 4.65],  target: [-0.30, 1.12, 0.0] },
      refrigerated: { pos: [0.76, 1.15, 2.25],  target: [0.76, 1.05, 0.0] },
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
    let syncDessertNav = () => {};
    let signFocusToken = 0;
    let activeSign = null;
    let focusedSign = null;
    const signObstacles={drinks:[],icecream:[]};
    const hiddenSignObjects=new Map();
    function restoreSignObjects(){for(const [o,v] of hiddenSignObjects)o.visible=v;hiddenSignObjects.clear();focusedSign=null;}
    function concealSignObjects(kind){focusedSign=kind;for(const o of signObstacles[kind]){hiddenSignObjects.set(o,o.visible);o.visible=false;}state.hoveredGroup=null;document.getElementById('hover-tooltip').classList.add('hidden');}
    function positionSignMore(){if(!activeSign)return;const sign=hitboxes.find(h=>h.userData[activeSign==='drinks'?'isDrinksSign':'isIcecreamSign']);if(!sign)return;const p=sign.getWorldPosition(new THREE.Vector3());p.y+=.21;p.project(camera);const b=document.getElementById('sign-more');b.style.left=Math.max(65,Math.min(innerWidth-65,(p.x+1)*innerWidth/2))+'px';b.style.top=Math.max(85,(1-p.y)*innerHeight/2-12)+'px';}

    function hideSignMore(){restoreSignObjects();activeSign=null;document.getElementById('sign-more').hidden=true;}
    function showSignMore(kind){activeSign=kind;const b=document.getElementById('sign-more');b.dataset.kind=kind;b.hidden=false;positionSignMore();}
    function showSignModal(){
      if(activeSign==='drinks'){renderDrinksMenu();document.getElementById('drinks-modal').classList.add('active');}
      if(activeSign==='icecream'){const m=document.getElementById('icecream-modal'),c=document.getElementById('icecream-card');m.classList.remove('hidden');m.classList.add('flex');requestAnimationFrame(()=>{c.classList.remove('scale-95','opacity-0');c.classList.add('scale-100','opacity-100');});}
    }
    let syncMainNav = () => {};
    function focusSign(flag, reveal) {
      updateFloorUI(false);
      hideSignMore();
      const token = ++signFocusToken;
      const sign = hitboxes.find(h => h.userData[flag]);
      if (!sign) { reveal(); return; }
      concealSignObjects(flag==='isDrinksSign'?'drinks':'icecream');
      intro = null;
      const p = sign.getWorldPosition(new THREE.Vector3());
      const aspect = window.innerWidth / window.innerHeight;
      const distance = Math.max(1.05, .70 / aspect);
      state.cameraTargetPos.set(p.x,p.y+.05,p.z+distance);
      state.controlsTargetPos.copy(p);
      state.isTransitioning = true;
      const start = performance.now();
      function wait() {
        if(token !== signFocusToken) return;
        if (!state.isTransitioning || performance.now()-start > 1800) reveal();
        else requestAnimationFrame(wait);
      }
      requestAnimationFrame(wait);
    }
    const hitboxes = [];
    const clock = new THREE.Clock();

    function isPortraitScreen() {
      return window.innerHeight > window.innerWidth;
    }

    // Aplica el preset activo adaptando la distancia de cámara en pantallas verticales (aspect < 1)
    let activeFloor=0;
    function updateFloorUI(show){document.body.classList.toggle('fridge-focus',show);document.getElementById('floor-nav').hidden=!show;document.querySelectorAll('[data-floor]').forEach(b=>{const on=Number(b.dataset.floor)===activeFloor;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});}
    function focusFloor(n){if(!n){applyCameraPreset('refrigerated');return;}activeFloor=n;state.currentPreset='refrigerated';hideSignMore();intro=null;const y=REFRIGERATED_HEIGHTS[n-1]+.08;const aspect=innerWidth/innerHeight;const distance=Math.max(1.25,1.38/(2*Math.tan(Math.PI/8)*aspect));state.cameraTargetPos.set(.88,y+.07,distance);state.controlsTargetPos.set(.88,y,0);state.isTransitioning=true;updateFloorUI(true);}
    function applyCameraPreset(presetKey) {
      activeFloor=0;updateFloorUI(presetKey==='refrigerated');
      signFocusToken++;
      hideSignMore();
      intro = null;
      state.currentPreset = presetKey;
      const cfg = CAMERA_PRESETS[presetKey] || CAMERA_PRESETS.overview;
      const portrait = isPortraitScreen();
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const mobileSidePad = portrait ? Math.max(0.92, 0.69 / Math.max(0.20, aspect)) : 1.0;
      const zMultiplier = portrait ? (presetKey === 'overview' ? mobileSidePad : 1.26) : (aspect < 1.35 ? 1.12 : 1.0) * (presetKey === 'overview' ? 1.10 : 1.0);

      state.cameraTargetPos.set(cfg.pos[0], cfg.pos[1], cfg.pos[2] * zMultiplier);
      state.controlsTargetPos.set(cfg.target[0], cfg.target[1], cfg.target[2]);
      if (portrait && presetKey === "overview") {
        state.cameraTargetPos.set(0.18, 1.18, Math.max(3.8, 2.85 / (2 * Math.tan(Math.PI / 8) * aspect) + 0.38));
        state.controlsTargetPos.set(0.18, 1.10, 0);
      }
      state.isTransitioning = true;
    }

    // Enfoca el postre seleccionado encuadrándolo en la mitad superior si hay Bottom Sheet abierto
    function focusProductCamera(product) {
      signFocusToken++;
      hideSignMore();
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
        ctx.lineWidth = 22;
        ctx.strokeRect(11, 11, w - 22, h - 22);

        ctx.fillStyle = '#f9fafb';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 38px Inter, sans-serif';
        ctx.fillText('HELADOS', w / 2, h * 0.15);
        ctx.font = 'bold 30px Inter, sans-serif';
        ['ARÁNDANO','LÚCUMA','MARACUYÁ','CHOCOLATE'].forEach((v,i)=>ctx.fillText(v,w/2,h*(.32+i*.16)));
      }, 420, 360);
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
      return createCanvasTexture((ctx,w,h)=>{
        ctx.fillStyle='#fff'; ctx.fillRect(0,0,w,h);
        ctx.strokeStyle='#c8bbaa'; ctx.lineWidth=6; ctx.strokeRect(3,3,w-6,h-6);
        ctx.fillStyle='#211a15'; ctx.textAlign='center'; ctx.textBaseline='middle';
        const shortNames={'Torta de Chocolate Húmeda':'Torta Chocolate','Tres Leches Clásico':'Tres Leches','Tiramisú Artesanal':'Tiramisú','Cheesecake de Arándanos':'Cheesecake Arándanos','Pionono de Manjar Blanco':'Pionono','Torta Helada de Fresa':'Torta Fresa','Porción Choco-Fudge Para llevar':'Choco Fudge','Torta Trufa & Lúcuma Para llevar':'Torta Chocolúcuma','Alfajor Artesanal de Maicena':'Alfajor'}; const name=shortNames[product.name]||product.name; const words=name.split(/\s+/); let lines=[name];
        if(words.length>1 && name.length>15){
          let best=Infinity; for(let i=1;i<words.length;i++){const x=words.slice(0,i).join(' '), y=words.slice(i).join(' ');const score=Math.max(x.length,y.length);if(score<best){best=score;lines=[x,y];}}
        }
        let size=68; do {ctx.font=`800 ${size}px Montserrat, Arial, sans-serif`; if(lines.every(l=>ctx.measureText(l).width<w-30))break; size-=2;}while(size>18);
        lines.forEach((l,i)=>ctx.fillText(l,w/2,lines.length===1? h*.32:h*(.19+i*.27)));
        ctx.font='800 67px Montserrat, Arial, sans-serif'; ctx.fillText(`S/ ${product.price.toFixed(2)}`,w/2,h*.80);
      }, 640, 300);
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
      fridgeLight.position.set(0.76, 1.5, 0.2);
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
      // Select on a genuine tap, independently of OrbitControls' click synthesis.
      const canvas = renderer.domElement;
      canvas.style.touchAction = 'none';
      const pointers = new Set();
      let tap = null;
      canvas.addEventListener('pointerdown', e => {
        pointers.add(e.pointerId);
        if (pointers.size !== 1 || e.button !== 0) { tap = null; return; }
        tap = { id: e.pointerId, x: e.clientX, y: e.clientY };
      }, true);
      window.addEventListener('pointermove', e => {
        if (tap && tap.id === e.pointerId && Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>10) tap=null;
      }, true);
      window.addEventListener('pointercancel', e => { pointers.delete(e.pointerId); tap=null; }, true);
      window.addEventListener('pointerup', e => {
        const valid = tap && tap.id === e.pointerId && pointers.size === 1 && Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<=10;
        pointers.delete(e.pointerId); tap=null;
        if (!valid) return;
        const rect=canvas.getBoundingClientRect();
        if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) return;
        const point={clientX:e.clientX,clientY:e.clientY};
        requestAnimationFrame(()=>onCanvasClick(point));
      }, true);
      window.addEventListener('blur',()=>{pointers.clear();tap=null;});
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

      const counterWoodTex = createCanvasTexture((c,w,h)=>{
let seed=42;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
for(let i=0;i<10;i++){const x=i*w/10, bw=w/10;const l=54+rnd()*12;c.fillStyle=`hsl(34,38%,${l}%)`;c.fillRect(x,0,bw,h);for(let j=0;j<65;j++){const xx=x+rnd()*bw;c.strokeStyle=`rgba(83,49,23,${.025+rnd()*.15})`;c.lineWidth=.5+rnd()*1.8;c.beginPath();c.moveTo(xx,0);for(let y=0;y<=h;y+=12)c.lineTo(xx+Math.sin(y*.018+j)*2.5,y);c.stroke();}c.fillStyle='rgba(70,43,24,.28)';c.fillRect(x,0,1.5,h);if(i%2===0){const kx=x+bw*.5,ky=h*(.2+rnd()*.6);for(let r=2;r<17;r+=2){c.strokeStyle='rgba(75,43,20,.22)';c.beginPath();c.ellipse(kx,ky,r*.45,r*1.6,.12,0,Math.PI*2);c.stroke();}}}
},1024,512);
      const boardWoodTex = createWoodGrainTexture('#c6a87e', 'rgba(78, 43, 16, 0.25)');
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
      const baseCounter = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.72, 0.76), woodMat);
      baseCounter.position.set(-0.45, 0.36, 0);
      baseCounter.castShadow = true;
      baseCounter.receiveShadow = true;
      group.add(baseCounter);

      // Logo estampado directamente sobre el frente de madera.
      const brandTexture = new THREE.TextureLoader().load('data:image/png;base64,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');
      brandTexture.encoding = THREE.sRGBEncoding;
      brandTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const brandMaterial = new THREE.MeshStandardMaterial({ map: brandTexture, transparent: true, opacity: .88, roughness: 1, depthWrite: false, alphaTest: 0.02, polygonOffset: true, polygonOffsetFactor: -1 });
      const brandLogo = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.76 * 286 / 540), brandMaterial);
      brandLogo.position.set(-0.45, 0.36, 0.382); brandLogo.scale.setScalar(.88);
      group.add(brandLogo);


      const box=(w,h,d,x,y,z,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);group.add(m);return m;};
      box(2.00,.045,.80,-.45,.735,0,tableBoardMat);
      
      for(const x of [-.45,.45]) for(const z of [-.26,.26]) box(.022,.92,.022,x,1.20,z,blackFrameMat);
      for(const y of [.76,1.66]) {for(const z of [-.26,.26]) box(.92,.022,.022,0,y,z,blackFrameMat);for(const x of [-.45,.45]) box(.022,.022,.54,x,y,0,blackFrameMat);}
      box(.88,.012,.50,0,1.65,0,glassShelfMat);
      for(const x of [-.45,.45]) box(.005,.88,.50,x,1.20,0,outerGlassMat);
      box(.88,.88,.005,0,1.20,.26,outerGlassMat);
      [.77,1.05,1.36].forEach((y,i)=>{box(.88,.012,.50,0,y,0,glassShelfMat);
        if(i===0){for(const x of [-.21,.21])box(.39,.018,.43,x,y+.016,0,tableBoardMat);}
        else {box(.82,.018,.43,0,y+.016,0,tableBoardMat);for(const z of [-.20,.20])box(.82,.085,.018,0,y+.060,z,tableBoardMat);for(const x of [-.40,-.135,.135,.40])box(.018,.085,.40,x,y+.060,0,tableBoardMat);}
      });
      // Carta de bebidas sobre caballete de madera, a la izquierda.
      const menuTex=createCanvasTexture((c,w,h)=>{c.fillStyle='#17212b';c.fillRect(0,0,w,h);c.fillStyle='#34404a';for(let y=8;y<h;y+=12)c.fillRect(0,y,w,2);c.fillStyle='#fff';c.font='bold 31px sans-serif';c.fillText('BEBIDAS',18,42);c.fillText('P   G',242,42);c.font='23px sans-serif';[['INFUSIÓN','5   7'],['AMERICANO','6   8'],['CAPPUCCINO','8  10'],['COLD BREW','11 13']].forEach((v,i)=>{c.fillText(v[0],18,95+i*48);c.fillText(v[1],244,95+i*48);});},340,320);
      const easel=new THREE.Group();easel.position.set(-.76,1.01,.16);easel.rotation.x=-.18;group.add(easel);
      const board=new THREE.Mesh(new THREE.BoxGeometry(.42,.40,.035),new THREE.MeshStandardMaterial({color:0xf6f3ec}));easel.add(board);
      const menuFace=new THREE.Mesh(new THREE.PlaneGeometry(.36,.34),new THREE.MeshBasicMaterial({map:menuTex}));menuFace.position.z=.019;easel.add(menuFace);
      for(const x of [-.12,.12]){const leg=box(.027,.27,.035,-.76+x,.865,.12,tableBoardMat);leg.rotation.x=-.12;}
      box(.42,.025,.075,-.76,.81,.19,tableBoardMat);
      const rearLeg=box(.028,.32,.035,-.76,.89,-.02,tableBoardMat);rearLeg.rotation.x=.38;
      const artTex=createCanvasTexture((c,w,h)=>{c.fillStyle='#f7f4ed';c.fillRect(0,0,w,h);c.fillStyle='#d9d7d0';c.fillRect(25,25,w-50,h-50);c.fillStyle='#eeeae2';c.fillRect(32,32,w-64,h-64);c.save();c.scale(2,2);c.translate(w/4,0);c.fillStyle='#b9aaa0';c.beginPath();c.ellipse(0,265,85,12,0,0,7);c.fill();for(let i=3;i>=0;i--){const y=105+i*37;const g=c.createLinearGradient(-80,0,80,0);g.addColorStop(0,'#4a2922');g.addColorStop(.45,'#996653');g.addColorStop(1,'#58342c');c.fillStyle=g;c.beginPath();c.moveTo(-78,y);c.quadraticCurveTo(0,y+18,78,y);c.lineTo(78,y+29);c.quadraticCurveTo(0,y+47,-78,y+29);c.closePath();c.fill();for(let j=0;j<160;j++){c.fillStyle=j%2?'#b38670':'#624033';c.globalAlpha=.4;c.fillRect(-74+(j*37)%148,y+8+(j*13)%20,2,2);}c.globalAlpha=1;c.strokeStyle='#e9d7c7';c.lineWidth=8;c.beginPath();c.moveTo(-76,y+28);c.quadraticCurveTo(0,y+46,76,y+28);c.stroke();}c.fillStyle='#a77b68';c.beginPath();c.ellipse(0,105,78,22,0,0,7);c.fill();c.fillStyle='#d9b4a0';c.beginPath();c.ellipse(0,102,64,14,0,0,7);c.fill();c.restore();},512,640);
      const art=new THREE.Group();art.position.set(-1.25,.88,.25);art.rotation.x=-.13;group.add(art);const frameMat=new THREE.MeshStandardMaterial({color:0x806451,roughness:.82});art.add(new THREE.Mesh(new THREE.BoxGeometry(.17,.23,.018),frameMat));const print=new THREE.Mesh(new THREE.PlaneGeometry(.145,.205),new THREE.MeshBasicMaterial({map:artTex}));print.position.z=.010;art.add(print);for(const x of [-.079,.079]){const m=new THREE.Mesh(new THREE.BoxGeometry(.012,.23,.012),frameMat);m.position.set(x,0,.014);art.add(m);}for(const y of [-.109,.109]){const m=new THREE.Mesh(new THREE.BoxGeometry(.17,.012,.012),frameMat);m.position.set(0,y,.014);art.add(m);}
      const drinkHit=new THREE.Mesh(new THREE.BoxGeometry(.38,.36,.06),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));drinkHit.position.set(-.76,1.01,.19);drinkHit.userData={isDrinksSign:true};group.add(drinkHit);hitboxes.push(drinkHit);

      // Accesorios del local, independientes de los objetos interactivos.
      const cream=new THREE.MeshStandardMaterial({color:0xf2e9db}), red=new THREE.MeshStandardMaterial({color:0x81232e}), green=new THREE.MeshStandardMaterial({color:0x244b39}), wire=new THREE.MeshStandardMaterial({color:0x75675c,metalness:.65,roughness:.4});
      function prop(parent,geo,mat,x,y,z){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
      function cube(parent,w,h,d,mat,x,y,z){return prop(parent,new THREE.BoxGeometry(w,h,d),mat,x,y,z);}
      function textPanel(parent,w,h,x,y,z,draw){return prop(parent,new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:createCanvasTexture(draw,512,256),transparent:true}),x,y,z);}
      const cal=new THREE.Group();cal.position.set(-.62,.76,.325);group.add(cal);
      const calWood=new THREE.MeshStandardMaterial({map:boardWoodTex,color:0x987650,roughness:.8});
      cube(cal,.25,.016,.12,calWood,0,.008,0);cube(cal,.23,.017,.065,calWood,0,.135,-.018);for(const x of [-.106,.106])cube(cal,.016,.12,.065,calWood,x,.071,-.018);
      const dateFaces=[];
      for(let i=0;i<3;i++){const x=-.065+i*.065;cube(cal,.058,.092,.006,cream,x,.068,.022);const canvas=document.createElement('canvas');canvas.width=256;canvas.height=384;const tex=new THREE.CanvasTexture(canvas);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=renderer.capabilities.getMaxAnisotropy();prop(cal,new THREE.PlaneGeometry(.055,.089),new THREE.MeshBasicMaterial({map:tex}),x,.068,.026);dateFaces.push({canvas,tex});const ring=prop(cal,new THREE.TorusGeometry(.012,.0015,8,24),wire,x,.118,.012);ring.rotation.y=Math.PI/2;}
      let lastDate='';function refreshCalendar(){const parts=new Intl.DateTimeFormat('es-PE',{timeZone:'America/Lima',day:'2-digit',month:'short'}).formatToParts(new Date());const day=parts.find(p=>p.type==='day').value.padStart(2,'0');const month=parts.find(p=>p.type==='month').value.replace('.','').slice(0,3).toUpperCase();const values=[month,...day];if(values.join('')===lastDate)return;lastDate=values.join('');dateFaces.forEach(({canvas,tex},i)=>{const c=canvas.getContext('2d');const g=c.createLinearGradient(0,0,256,384);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#e9e9e6');c.fillStyle=g;c.fillRect(0,0,256,384);c.strokeStyle='#b9a78e';c.lineWidth=5; c.fillStyle='#211b16';c.textAlign='center';c.textBaseline='middle';c.font=i===0?'bold 100px Arial':'bold 270px Arial';c.save();c.translate(128,192);if(i===0)c.rotate(-Math.PI/2);c.fillText(values[i],0,0);c.restore();tex.needsUpdate=true;});}refreshCalendar();setInterval(refreshCalendar,1000);document.addEventListener('visibilitychange',refreshCalendar);
      const ornament=new THREE.Group();ornament.position.set(-1.25,.76,-.025);ornament.scale.set(1,1.48,1);group.add(ornament);
      function line3(parent,points,r,mat){return prop(parent,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),Math.max(8,points.length*3),r,8,false),mat,0,0,0);}
      cube(ornament,.24,.018,.14,tableBoardMat,0,.009,0);for(const x of [-.075,.075])cube(ornament,.018,.055,.022,wire,x,.036,0);
      const pts=[];for(let i=0;i<=48;i++){const a=Math.PI*i/48;pts.push([.115*Math.cos(a),.22+.125*Math.sin(a),0]);}line3(ornament,pts,.0018,wire);
      for(const x of [-.115,.115]){const loop=prop(ornament,new THREE.TorusGeometry(.009,.0015,8,24),wire,x,.22,0);line3(ornament,[[x,.21,0],[x*.93,.18,0],[x*.9,.14,0]],.0014,wire);}
      prop(ornament,new THREE.TorusGeometry(.008,.0015,8,24),wire,0,.351,0);
      const fabric=new THREE.MeshStandardMaterial({color:0xb8b9b1,roughness:1,side:THREE.DoubleSide});cube(ornament,.205,.19,.004,fabric,0,.125,0);cube(ornament,.106,.115,.008,blackFrameMat,0,.145,.008);
      textPanel(ornament,.09,.10,0,.145,.013,(c,w,h)=>{c.strokeStyle='#dedbd2';c.lineWidth=4;c.beginPath();c.moveTo(100,190);c.lineTo(100,95);c.lineTo(190,55);c.lineTo(400,95);c.lineTo(400,190);c.closePath();c.moveTo(100,125);c.lineTo(400,125);c.moveTo(100,155);c.lineTo(400,155);c.moveTo(250,190);c.lineTo(250,220);c.moveTo(180,220);c.lineTo(320,220);c.stroke();});
      const flakeMat=new THREE.MeshStandardMaterial({color:0x651c2b,roughness:.88});
      function snowflake(x,y,r,rot){const f=new THREE.Group();f.position.set(x,y,.025);f.rotation.z=rot;ornament.add(f);for(let i=0;i<6;i++){const arm=new THREE.Group();arm.rotation.z=i*Math.PI/3;f.add(arm);cube(arm,.009,r,.006,flakeMat,0,r/2,0);for(const t of [-1,1])for(const k of [.48,.78]){const branch=cube(arm,.007,r*.34,.006,flakeMat,t*r*.10,r*k,0);branch.rotation.z=-t*.85;}}}
      snowflake(-.087,.115,.057,.2);snowflake(.091,.19,.045,-.2);snowflake(.095,.105,.035,.4);
      const tree=new THREE.Group();tree.position.set(-.28,1.67,-.17);tree.scale.setScalar(.78);group.add(tree);const sh=new THREE.Shape();sh.moveTo(-.12,0);sh.lineTo(-.065,.13);sh.lineTo(-.10,.13);sh.lineTo(-.035,.25);sh.lineTo(-.065,.25);sh.lineTo(0,.43);sh.lineTo(.065,.25);sh.lineTo(.035,.25);sh.lineTo(.10,.13);sh.lineTo(.065,.13);sh.lineTo(.12,0);sh.closePath();prop(tree,new THREE.ExtrudeGeometry(sh,{depth:.024,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:2}),tableBoardMat,0,0,0);for(const [x,y,i] of [[-.08,.14,0],[.08,.14,1],[-.05,.25,1],[.05,.25,0]])prop(tree,new THREE.SphereGeometry(.022,12,10),i?green:red,x,y,.035);
      const cup=new THREE.Group();cup.position.set(.25,1.67,.14);group.add(cup);const kraft=new THREE.MeshStandardMaterial({color:0xad8052,roughness:.85});prop(cup,new THREE.CylinderGeometry(.064,.049,.105,32),kraft,0,.0525,0);const lid=new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.38,roughness:.12,depthWrite:false});prop(cup,new THREE.SphereGeometry(.067,24,12,0,Math.PI*2,0,Math.PI/2),lid,0,.107,0);prop(cup,new THREE.CylinderGeometry(.069,.069,.009,32),lid,0,.107,0);textPanel(cup,.066,.045,0,.055,.064,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.ellipse(w/2,h/2,w*.46,h*.46,0,0,Math.PI*2);c.fill();c.fillStyle='#503c2c';c.font='italic 65px serif';c.textAlign='center';c.fillText('La Tarta',w/2,h*.60);});
      const train=new THREE.Group();train.position.set(-.13,1.67,.15);train.scale.setScalar(1.15);group.add(train);cube(train,.13,.025,.045,red,0,.035,0);cube(train,.048,.067,.045,red,-.035,.075,0);cube(train,.055,.009,.052,cream,-.035,.113,0);const boiler=prop(train,new THREE.CylinderGeometry(.022,.022,.07,16),red,.025,.07,0);boiler.rotation.z=Math.PI/2;prop(train,new THREE.CylinderGeometry(.012,.009,.035,12),red,.05,.10,0);for(const x of [-.045,.045])for(const z of [-.026,.026]){const wheel=prop(train,new THREE.CylinderGeometry(.021,.021,.009,16),blackFrameMat,x,.023,z);wheel.rotation.x=Math.PI/2;const hub=prop(train,new THREE.CylinderGeometry(.009,.009,.011,16),cream,x,.023,z);hub.rotation.x=Math.PI/2;}
      const merryBase=cube(group,.22,.075,.025,tableBoardMat,.065,1.71,.12);const merryText=textPanel(group,.20,.065,.065,1.71,.134,(c,w,h)=>{c.fillStyle='#493629';c.fillRect(0,0,w,h);c.fillStyle='#fff4df';c.font='bold 76px Georgia';c.textAlign='center';c.fillText('MERRY',w/2,100);c.fillText('CHRISTMAS',w/2,200);});
      signObstacles.drinks.push(cal,art,ornament);signObstacles.icecream.push(tree,cup,train,merryBase,merryText);
      scene.add(group);
    }

    // 1. VITRINA REFRIGERADA VERTICAL (Derecha, x = 0.95)
    function buildRefrigeratedShowcaseRight() {
      const group = new THREE.Group();
      group.position.set(0.76, 0, 0);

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
        metalness: 0.1,
        depthWrite: false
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
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.297, 0.04), matteBlackMat);
        col.position.set(x, y - 0.0115, z);
        group.add(col);
      });

      // Techo negro mate
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.078, 0.012, 0.678), shelfGlassMat);
      roof.position.set(0, 1.78, 0);
      roof.castShadow = false;
      group.add(roof);

      const rb=(w,h,d,x,y,z,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);group.add(m);return m;};
      for(const z of [-.36,.36]) rb(1.16,.045,.04,0,1.78,z,matteBlackMat);
      for(const x of [-.56,.56]) {rb(.04,.045,.68,x,1.78,0,matteBlackMat);rb(.005,1.28,.678,x,1.12,0,outerGlassMat);}
      const trayMat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.35});
      [1.46,1.13,.80,.465].forEach((y,i)=>{const n=[3,4,3,4][i];for(let j=0;j<n;j++)rb(n===4?.22:.29,.012,.49,(j-(n-1)/2)*(n===4?.26:.36),y+.013,0,trayMat);});
      const tinWood=new THREE.MeshStandardMaterial({map:createWoodGrainTexture('#c6a477','rgba(90,55,25,.18)'),roughness:.7});
      for(const x of [-.29,.29]) {rb(.53,.025,.48,x,1.81,0,tinWood);for(const z of [-.23,.23])rb(.53,.045,.018,x,1.84,z,tinWood);for(const dx of [-.255,.255])rb(.018,.045,.46,x+dx,1.84,0,tinWood);}
      const tins=[[-.43,-.12,.17,.27,'#a42c35','COOKIES',false],[-.20,-.12,.24,.32,'#397b56','FESTIVE',false],[-.40,.12,.15,.20,'#9d3039','SEASON',true],[-.15,.12,.17,.19,'#e6d8bd','COOKIES',true],[.14,-.12,.23,.27,'#b83c45','SWEETS',false],[.40,-.10,.15,.23,'#d6c8a4','NOEL',true],[.12,.13,.15,.15,'#34714b','JOY',false],[.37,.13,.17,.14,'#ae343c','COOKIES',false]];
      tins.forEach(([x,z,w,h,color,word,cyl])=>{const tex=createCanvasTexture((c,W,H)=>{c.fillStyle=color;c.fillRect(0,0,W,H);c.fillStyle='#f5e6bd';for(let k=0;k<28;k++){const xx=(k*83)%W,yy=(k*47)%H;c.beginPath();c.arc(xx,yy,4,0,Math.PI*2);c.fill();}c.strokeStyle='#d5b878';c.lineWidth=8;c.strokeRect(8,8,W-16,H-16);c.font='bold 34px serif';c.textAlign='center';c.fillText(word,W/2,H*.56);},256,256);const mat=new THREE.MeshStandardMaterial({map:tex,metalness:.25,roughness:.45});const m=new THREE.Mesh(cyl?new THREE.CylinderGeometry(w/2,w/2,h,32):new THREE.BoxGeometry(w,h,.13),mat);m.position.set(x,1.835+h/2,z);group.add(m);});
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
      frontGlass.position.set(0, 1.12, 0.359);
      group.add(frontGlass);

      // Letrero superior negro tipo letterboard: "HELADOS: ARANDANO - LUCUMA"
      const signBoard = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.36, 0.035),
        new THREE.MeshStandardMaterial({ map: createLetterboardTexture(), roughness: 0.65 })
      );
      signBoard.position.set(-1.285, 1.84, -0.19);
      signBoard.castShadow = true;
      group.add(signBoard);
      // Zona de clic sobre el letrero: abre la experiencia de helados.
      const icecreamHit = new THREE.Mesh(
        new THREE.BoxGeometry(0.44, 0.38, 0.09),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
      );
      icecreamHit.position.set(-1.285, 1.84, -0.13);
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

         } else if (product.shape === 'croissant') {
          for(const cx of [-.265,0,.265]) {
            for(let j=0;j<9;j++){const a=-1.15+j*2.3/8;const m=new THREE.Mesh(new THREE.SphereGeometry(1,20,12),j%2?bodyMat:accentMat);const r=.035+.025*Math.cos(a);m.scale.set(r,.045*Math.cos(a)+.012,.035);m.position.set(cx+.072*Math.sin(a),.055,.055*Math.cos(a));m.rotation.y=-a;m.castShadow=true;itemGroup.add(m);}
            if(product.id==='croissant-mixto'){const filling=new THREE.Mesh(new THREE.BoxGeometry(.105,.012,.055),new THREE.MeshStandardMaterial({color:0xe6b1a0}));filling.position.set(cx,.035,.055);itemGroup.add(filling);}
          }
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

        // Elevar postres refrigerados y solo Mil hojas y Alfajor de la vitrina normal.
        if (product.showcase === 'Vitrina Refrigerada' || (product.showcase === 'Vitrina Normal' && ['millefeuille', 'alfajor'].includes(product.shape))) {
          const dessert = new THREE.Group();
          const hasPlate = ['cake-slice', 'cup-dessert', 'roll-cake'].includes(product.shape);
          itemGroup.children.slice(hasPlate ? 1 : 0).forEach(mesh => dessert.add(mesh));
          itemGroup.add(dessert);
          itemGroup.userData.dessertLift = dessert;
        }

        // Cartel frontal con nombre y precio en Soles (S/) para lectura directa en móvil
        const labelTex = createProductLabelTexture(product);
        const priceTag = new THREE.Mesh(
          new THREE.PlaneGeometry(product.showcase === 'Vitrina Normal' ? .27 : .25, .115),
          new THREE.MeshBasicMaterial({map: labelTex, toneMapped:false, side:THREE.DoubleSide})
        );
        labelTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        priceTag.position.set(0, .068, product.showcase === 'Vitrina Normal' ? .235 : .145);
        priceTag.rotation.x = 0;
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
        tapDot.position.set(0.088, 0.042, 0.132); tapDot.visible=false;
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
          dessertLift: itemGroup.userData.dessertLift,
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
      if (focusedSign || event.pointerType === 'touch') return;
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
        if(hits[0].object.userData.isDrinksSign){state.hoveredGroup=null;document.body.style.cursor='pointer';document.getElementById('tooltip-name').textContent='Carta de bebidas';document.getElementById('tooltip-price').textContent='Acercar letrero';tooltip.style.left=`${event.clientX}px`;tooltip.style.top=`${event.clientY-12}px`;tooltip.classList.remove('hidden');return;}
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
      if(focusedSign)return;
      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(hitboxes, false);
      if (hits.length > 0) {
        if (hits[0].object.userData.isDrinksSign) { openDrinksMenu(); return; }
        if (hits[0].object.userData.isIcecreamSign) {
          openIcecreamExperience();
          return;
        }
        const product = hits[0].object.userData.product;

        openProductDetail(product);
      } else if (state.selectedProduct) {
        closeProductDetail(false);
      }
    }


    function openIcecreamExperience() {
      if (state.selectedProduct) closeProductDetail(false);
      document.getElementById('hover-tooltip').classList.add('hidden');
      // Acercamiento suave al letrero, conservando el sistema de cámara existente.
      syncDessertNav("icecream");
      focusSign("isIcecreamSign", () => showSignMore("icecream"));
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
    }

    let selectedIcecreamFlavor = "arandano";
    let icecreamQty = 1;
    function selectIcecreamFlavor(flavor) {
      selectedIcecreamFlavor = flavor;
      const options = {
        arandano: ['Arándano', 'Helado artesanal de arándano, de perfil frutal y refrescante.'],
        lucuma: ['Lúcuma', 'Helado artesanal de lúcuma, de sabor tradicional peruano y textura cremosa.'],
        maracuya: ['Maracuyá', 'Frutal, ácido y refrescante.'],
        chocolate: ['Chocolate', 'Cremoso, con intenso sabor a chocolate.']
      };
      const item = options[flavor];
      document.getElementById('icecream-price').textContent = iceProduct(flavor)?'S/ '+Number(iceProduct(flavor).price).toFixed(2):'No disponible';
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
      const wrap = document.getElementById('detail-photo-wrap');
      const img = document.getElementById('detail-photo');
      const name = product.name.toLocaleLowerCase('es');
      const photoId = DEMO_PRODUCT_PHOTOS.find(([keyword]) => name.includes(keyword))?.[1] || 'photo-1488477181946-6428a0291777';
      wrap.classList.remove('is-fallback');
      img.alt = `Fotografía referencial de ${product.name}`;
      img.onerror = () => wrap.classList.add('is-fallback');
      img.src = product.image_url || `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1000&q=82`;
    }


    // Menú real de la fotografía manuscrita del cliente. Imágenes provisionales.
    let DRINKS_CATALOG = [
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
      syncMainNav('drinks');
      focusSign('isDrinksSign', () => showSignMore('drinks'));
    }
    function closeDrinksMenu(){
      document.getElementById('drinks-modal').classList.remove('active');
      document.body.style.overflow='';
    }
    function drinkPhoto(d, width=450){return d.image_url || 'https://images.unsplash.com/'+d.photo+'?auto=format&fit=crop&w='+width+'&q=75'}
    function renderDrinksMenu(){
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
      add.onclick=()=>{const [size,price]=d.sizes[selected],id=d.id;const existing=state.cart.find(item=>item.id===id);if(existing)existing.qty+=qty;else state.cart.push({id,name:d.name+' ('+size+')',price,qty});updateCartUI();showToast(qty+' × '+d.name+' '+size+' agregado al pedido')};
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
      const previous = state.selectedProduct;
      detailRevealToken++;
      state.selectedProduct = null;
      document.getElementById('dessert-detail-panel').classList.remove('detail-rising');
      document.getElementById('dessert-detail-panel').classList.add('hidden');
      document.getElementById('camera-nav').classList.remove('opacity-0', 'pointer-events-none');
      document.body.classList.remove('product-detail-open');
      if (restorePreset) {
        if(previous && previous.showcase !== "Bebidas") {
          const view = previous.showcase === "Vitrina Normal" ? "dry" : "refrigerated";
          syncDessertNav(view);
          if(view==="refrigerated" && activeFloor)focusFloor(activeFloor);else applyCameraPreset(view);
        } else applyCameraPreset(state.currentPreset);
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
      } else if(focusedSign){
        const kind=focusedSign;focusSign(kind==='drinks'?'isDrinksSign':'isIcecreamSign',()=>showSignMore(kind));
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
          camera.position.copy(state.cameraTargetPos);
          controls.target.copy(state.controlsTargetPos);
          state.isTransitioning = false;
        }
      }

      hitboxes.forEach((hb) => {
        if (hb.userData.isIcecreamSign || hb.userData.isDrinksSign) return;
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
        const dessertLift = group.userData.dessertLift;
        if (dessertLift) {
          const focused = !focusedSign && (product.showcase === 'Vitrina Normal' ? state.currentPreset === 'dry' : document.body.classList.contains('fridge-focus'));
          const lift = focused ? 0.105 / Math.max(group.scale.y, 0.01) : 0;
          dessertLift.position.y += (lift - dessertLift.position.y) * 0.10;
          // Mantener la zona táctil sobre el postre elevado y su etiqueta.
          hb.position.y = 0.06 + dessertLift.position.y * 0.5;
          hb.scale.y = 1 + dessertLift.position.y / 0.18;
        }


        const tapDot = group.children.find((c) => c.userData && c.userData.isTapDot);
        if (tapDot) {
          const pulse = 1 + Math.sin(elapsed * 3.2 + group.position.x * 4) * 0.18;
          tapDot.scale.setScalar(isSelected ? 1.35 : pulse);
        }
      });

      controls.update();
      positionSignMore();
      const offerButton=document.getElementById('offers-float');
      const offerPoint=new THREE.Vector3(.76,2.20,.05).project(camera);
      const offerX=(offerPoint.x+1)*innerWidth/2,offerY=(1-offerPoint.y)*innerHeight/2;
      offerButton.hidden=!!(activeSign||focusedSign||state.selectedProduct||document.getElementById('christmas-welcome')?.open||!['overview','refrigerated'].includes(state.currentPreset)||offerPoint.z>1||offerPoint.z< -1||offerX<0||offerX>innerWidth||offerY<0||offerY>innerHeight);
      if(!offerButton.hidden){offerButton.style.left=Math.max(60,Math.min(innerWidth-60,offerX))+'px';offerButton.style.top=Math.max(65,Math.min(innerHeight-90,offerY))+'px';}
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
          <div class="cart-thumb"></div>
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
        const thumb = card.querySelector('.cart-thumb');
        const drink = DRINKS_CATALOG.find(d=>item.id===d.id);
        const photoId = drink?.photo || DEMO_PRODUCT_PHOTOS.find(([key])=>item.name.toLocaleLowerCase('es').includes(key))?.[1];
        if(photoId){const img=document.createElement('img');img.alt='';img.src='https://images.unsplash.com/'+photoId+'?auto=format&fit=crop&w=160&q=75';img.onerror=()=>img.remove();thumb.append(img);}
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
      if (state.deliveryMode) message += `Modalidad: ${state.deliveryMode}\n\n`;
      state.cart.forEach((item) => {
        message += `• ${item.qty}x ${item.name} — S/ ${(item.price * item.qty).toFixed(2)}\n`;
      });
      message += `\n*Subtotal / Total: S/ ${totalAmount.toFixed(2)}*`;

      if (hasPendingPrices) message += "\n*Precio de helados por confirmar*";
      waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    }

    function setupUI() {
      document.querySelectorAll("[data-floor]").forEach(b=>b.addEventListener("click",()=>focusFloor(Number(b.dataset.floor))));
      document.getElementById('offers-float').addEventListener('click',()=>document.getElementById('offers-dialog').showModal());
      document.getElementById("sign-more").addEventListener("click",showSignModal);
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
        hideSignMore();
        moveCurve(key);
        mainButtons.forEach(b=>{b.classList.toggle('active',b.dataset.main===key);b.setAttribute('aria-pressed',String(b.dataset.main===key));});
        dessertNav.hidden=key!=='desserts';
        mainButtons[1].setAttribute('aria-expanded',String(key==='desserts'));
        if(key==='desserts')positionDessertNav();
      }
      syncMainNav = selectMain;
      syncDessertNav = view => { selectMain("desserts"); subButtons.forEach(b=>b.classList.toggle("active",b.dataset.view===view)); };
      mainButtons.forEach(btn=>btn.addEventListener('click',()=>{
        signFocusToken++;
        closeProductDetail(false);
        const key=btn.dataset.main;
        if(key==='desserts' && !dessertNav.hidden){dessertNav.hidden=true;btn.setAttribute('aria-expanded','false');return;}
        selectMain(key);
        if(key==='overview'){subButtons.forEach(b=>b.classList.remove('active'));applyCameraPreset('overview');}
        if(key==='drinks'){openDrinksMenu();}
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
        window.ltFirstOrderTour?.();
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

      const checkout = document.getElementById('checkout-dialog');
      const checkoutForm = document.getElementById('checkout-form');
      const checkoutLink = document.getElementById('whatsapp-order-link');
      checkoutLink.addEventListener('click', e=>{e.preventDefault();if(!state.cart.length)return;document.getElementById('checkout-total').textContent=document.getElementById('cart-total').textContent;checkout.showModal();});
      document.getElementById('checkout-back').onclick=()=>checkout.close();
      checkoutForm.addEventListener('submit',async e=>{e.preventDefault();if(!state.cart.length)return;const name=checkoutForm.elements.customer.value.trim();if(!name){checkoutForm.elements.customer.focus();return;}if(checkoutForm.dataset.busy)return;checkoutForm.dataset.busy='1';try{const response=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cart:state.cart.map(({id,qty})=>({id,qty}))})});const result=await response.json();if(!response.ok)throw Error(result.error||'No se pudo registrar');}catch(err){alert(err.message);return;}finally{delete checkoutForm.dataset.busy;}const payment=checkoutForm.elements.payment.value;const url=new URL(checkoutLink.href);url.searchParams.set('text',(url.searchParams.get('text')||'')+'\nCliente: '+name+'\nMétodo de pago: '+payment+(state.deliveryMode==='Delivery'?'\nCosto de delivery por confirmar':''));const delivery=state.deliveryMode==='Delivery';document.getElementById('confirmation-name').textContent='¡Gracias por tu compra, '+name+'!';document.getElementById('confirmation-note').textContent=delivery?'Coordina la entrega y el pago con La Tarta.':'Acércate a caja para realizar el pago de tu pedido.';const send=document.getElementById('confirmation-send');send.hidden=!delivery||WHATSAPP_NUMBER==='51999999999';send.href=url.href;document.getElementById('confirmation-status').textContent=delivery?(send.hidden?'El canal de delivery aún no está configurado.':'Envía tu pedido por WhatsApp para coordinar la entrega.'):'Presenta tu pedido en caja. El pago está pendiente.';state.cart=[];updateCartUI();checkout.close();document.getElementById('order-confirmation').showModal();});
      document.getElementById('confirmation-back').onclick=()=>{document.getElementById('order-confirmation').close();closeCart();};
      state.deliveryMode = 'Recojo en tienda';
      document.getElementById('open-cart-btn').addEventListener('click', () => { updateCartUI(); openCart(); });
      document.getElementById('close-cart-btn').addEventListener('click', closeCart);
      backdrop.addEventListener('click', closeCart);
    }

    let available=[];
    const normalize = x => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const iceProduct = flavor => available.find(p=>normalize(p.category).startsWith('helad')&&normalize(p.name).includes(flavor));
    async function loadCatalog(){
      const db=window.tartaDB;if(!db)throw Error('Configura Supabase');
      const [a,b]=await Promise.all([db.from('products').select('*').eq('active',true).eq('daily',true),db.from('layouts').select('shelves').eq('id','current').single()]);
      if(a.error||b.error)throw Error(a.error?.message||b.error?.message);
      available=a.data.filter(p=>p.price!==null&&p.stock>0);const map=new Map(available.map(p=>[p.id,p]));
      const shelves=b.data.shelves||{};
      DISPLAY_PRODUCTS=Object.entries(shelves).flatMap(([v,rows])=>rows.flatMap((row,i)=>row.flatMap((id,j)=>{
        const p=map.get(id), dry=v==='normal', y=(dry?[1.385,1.075,.795]:REFRIGERATED_HEIGHTS)[i];if(!p||y===undefined||/^(bebida|helad)/i.test(p.category))return [];
        const template=PRODUCTS.find(t=>normalize(t.name)===normalize(p.name));
        const x=(dry?-.525:.76)+(j-(row.length-1)/2)*(dry?.42:row.length===4?.26:.36);
        return [{...template,...p,ingredients:template?.ingredients||[],accentColor:p.accent_color||template?.accentColor||'#ffffff',shape:template?.shape||p.shape||'cake-slice',showcase:dry?'Vitrina Normal':'Vitrina Refrigerada',level:'Piso '+(i+1),position:[x,y,.05],displayScale:row.length>=4?.76:.92,displayInstance:v+'-'+i+'-'+j}];
      })));
      DRINKS_CATALOG=available.filter(p=>normalize(p.category).startsWith('bebida')).map(p=>({...p,category:normalize(p.category).includes('caliente')?'Calientes':'Frías',sizes:[['Presentación',Number(p.price)]],photo:'photo-1509042239860-f550ce710b93'}));
    }
    window.addEventListener('DOMContentLoaded', async () => {
      try { await loadCatalog(); } catch(e) { DISPLAY_PRODUCTS=[]; DRINKS_CATALOG=[]; console.error(e); alert('No se pudo cargar la carta: '+e.message); }
      document.querySelectorAll('[data-icecream-flavor]').forEach(btn => btn.addEventListener('click', () => selectIcecreamFlavor(btn.dataset.icecreamFlavor)));
      document.getElementById('close-icecream').addEventListener('click', closeIcecreamExperience);
      document.getElementById('icecream-return').addEventListener('click', () => {closeIcecreamExperience();document.querySelector('[data-main="overview"]').click();});
      document.getElementById('icecream-modal').addEventListener('click', (event) => {
        if (event.target.id === 'icecream-modal') closeIcecreamExperience();
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !document.getElementById('icecream-modal').classList.contains('hidden')) closeIcecreamExperience();
      });
      document.getElementById('icecream-minus').addEventListener('click', () => {icecreamQty=Math.max(1,icecreamQty-1);document.getElementById('icecream-qty').textContent=icecreamQty;});
      document.getElementById('icecream-plus').addEventListener('click', () => {icecreamQty++;document.getElementById('icecream-qty').textContent=icecreamQty;});
      document.getElementById('icecream-add-cart').addEventListener('click', () => {
        const flavor = ({arandano:'Arándano',lucuma:'Lúcuma',maracuya:'Maracuyá',chocolate:'Chocolate'})[selectedIcecreamFlavor];
        const p=iceProduct(selectedIcecreamFlavor);if(!p){showToast('Helado no disponible');return;}const id=p.id;
        const existing = state.cart.find(item => item.id === id);
        if (existing) existing.qty += icecreamQty;
        else state.cart.push({id, name:'Helado de '+flavor+' (presentación única)', price:Number(p.price), pricePending:false, qty:icecreamQty});
        updateCartUI();
        showToast(icecreamQty+'x Helado de '+flavor+' agregado al carrito');
        closeIcecreamExperience();
      });
      selectIcecreamFlavor('arandano');
      initScene();
      setupUI();
      updateCartUI();
      animate();
    });
  