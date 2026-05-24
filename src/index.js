'use strict';

// Import Threejs.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'

// Import stats.
import Stats from 'three/examples/jsm/libs/stats.module.js';

function resizeRendererToDisplaySize(renderer) {
    const canvas = renderer.domElement;
    const pixelRatio = window.devicePixelRatio;
    const width  = canvas.clientWidth  * pixelRatio | 0;
    const height = canvas.clientHeight * pixelRatio | 0;
    const needResize = canvas.width !== width || canvas.height !== height;
    if (needResize) {
        renderer.setSize(width, height, false);
    }
    return needResize;
}


function main(){
    
    const canvas = document.querySelector('#c');
    const renderer = new THREE.WebGLRenderer({antialias: true, canvas});
    renderer.setClearColor(new THREE.Color("rgb(20, 40, 60)"), 1);

    const fov = 75;
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const near = 0.1;
    const far = 20;
    const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
    camera.position.z = 4;
    camera.position.y = 2; 
    camera.lookAt(0,0,0);

    const scene = new THREE.Scene();

    scene.background = new THREE.Color(0xffffff); 

    // INITIAL SCENE
    const textureLoader = new THREE.TextureLoader();

    const textureSphere1 = textureLoader.load('assets/brick/Bricks092_4K-PNG_Color.png');
    const roughnessTexture1 = textureLoader.load('assets/brick/Bricks092_4K-PNG_Roughness.png');
    const metalnessTexture1 = textureLoader.load('assets/brick/Bricks092_4K-PNG_Metalness.png');
    const normalTexture1 = textureLoader.load('assets/brick/Bricks092_4K-PNG_NormalGL.png');

    const textureSphere2 = textureLoader.load('assets/vert_c/Tiles032_4K-PNG_Color.png');
    const roughnessTexture2 = textureLoader.load('assets/vert_c/Tiles032_4K-PNG_Roughness.png');
    const metalnessTexture2 = textureLoader.load('assets/vert_c/Tiles032_4K-PNG_Metalness.png');
    const normalTexture2 = textureLoader.load('assets/vert_c/Tiles032_4K-PNG_NormalGL.png');

    const geometry1 = new THREE.SphereGeometry(3, 50, 20);
    const geometry2 = new THREE.SphereGeometry(1, 50, 20);
    
    const material1 = new THREE.MeshStandardMaterial({ 
        map: textureSphere1,
        roughnessMap: roughnessTexture1,
        metalnessMap: metalnessTexture1,
        normalMap: normalTexture1,
        metalness: 1.0,
        roughness: 0.2,
    });

    const material2 = new THREE.MeshStandardMaterial({ 
        map: textureSphere2,
        roughnessMap: roughnessTexture2,
        metalnessMap: metalnessTexture2,
        normalMap: normalTexture2,
        metalness: 1.0,
        roughness: 0.2,
    });

    const sphere1 = new THREE.Mesh(geometry1, material1);
    //scene.add(sphere1);

    const sphere2 = new THREE.Mesh(geometry2, material2);
    sphere2.position.set(0,0,0);
    //scene.add(sphere2);

    const group = new THREE.Group();
    group.add( sphere1 );
    group.add( sphere2 );
    scene.add( group );

    var color = 0x6E6E6E;
    var intensity = 2;
    var distance = 1000;
    const light = new THREE.PointLight(color, intensity, distance);
    light.position.set(0, 0, 0);
    scene.add(light);

    const ambient_light = new THREE.AmbientLight( 0x606060 ); // soft white light
    scene.add(ambient_light);

    const hlight = new THREE.HemisphereLight( 0xffffbb, 0x080820, 1 );
    scene.add( hlight );

    const controls = new OrbitControls(camera, renderer.domElement);

    function render(time) {
        time *= 0.001;  // convert time to seconds

        sphere1.rotation.y = time * 0.7; // Tourne à moitié de la vitesse du temps (axe vertical)

        group.rotation.y = -time * 0.5;
        
        sphere2.rotation.y = time;       // Tourne à la vitesse normale
        sphere2.rotation.x = time * 0.3; // Ajoute un peu de rotation sur un autre axe pour le style
        
        sphere2.position.x = 4.4 * Math.cos(time);
        sphere2.position.y = -4.4 * Math.sin(time);

        light.position.x = 20 * Math.cos(time);
        light.position.y = -20 * Math.sin(time);
        
        
        if (resizeRendererToDisplaySize(renderer)) {
            const canvas = renderer.domElement;
            camera.aspect = canvas.clientWidth / canvas.clientHeight;
            camera.updateProjectionMatrix();
        }      

        renderer.render(scene, camera);
        stats.update();

        // next frame request       
        requestAnimationFrame(render);
        
    }
    
    let stats = new Stats();
    stats.domElement.style.position = 'absolute';
    stats.domElement.style.top = '0px';
    document.body.appendChild( stats.domElement );
    requestAnimationFrame(render);
}

main();
