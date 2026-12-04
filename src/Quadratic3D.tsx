import {useEffect, useRef, useState} from "react";
import {AxesHelper, Color, GridHelper, Line, PerspectiveCamera, Scene, WebGLRenderer} from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {QuadraticCurve} from "./objects/QuadraticCurve";

const SLIDERS = [
    { key:'a', min: -2, max: 2, step: 0.01 },
    { key:'b', min: -5, max: 5, step: 0.01 },
    { key:'c', min: -5, max: 5, step: 0.01 },
]as const

export function Quadratic3D() {
    const moutnRef = useRef<HTMLDivElement>(null)
    const curveRef = useRef<QuadraticCurve | null>(null)
    const [ coeffs, setCoeffs ] = useState({ a: 1, b: 0, c: 0 })

    useEffect(() => {
        const mount = moutnRef.current!
        const renderer = new WebGLRenderer({ antialias: true })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setSize(mount.clientWidth, mount.clientHeight)
        mount.appendChild(renderer.domElement)

        const scene = new Scene()
        scene.background = new Color(0x1e293b)

        const grid = new GridHelper(12, 12, 0x334155, 0x334155)
        grid.rotateX(Math.PI / 2) // GridHelper aslinya di bidang XZ
        grid.position.z = -0.01 // biar grid tidak menutupi kurva
        scene.add(grid, new AxesHelper(6))

        const camera = new PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100)
        camera.position.set(6, 5, 14)

        const controls = new OrbitControls(camera, renderer.domElement)
        controls.target.set(0, 3, 0)
        controls.enableDamping = true

        const curve = new QuadraticCurve()
        scene.add(curve)
        curveRef.current = curve

        renderer.setAnimationLoop(() => {
            controls.update()
            renderer.render(scene, camera)
        })

        const resize = () => {
            const width = mount.clientWidth
            const height = mount.clientHeight
            camera.aspect = width / height
            camera.updateProjectionMatrix()
            renderer.setSize(width, height)
        }

        window.addEventListener('resize', resize)

        return () => {
            window.removeEventListener('resize', resize)
            renderer.setAnimationLoop(null)
            controls.dispose()

            scene.traverse((object) => {
                if (object instanceof Line) {
                    object.geometry.dispose()
                    const material = object.material
                    if (Array.isArray(material)) {
                        material.forEach((m) => m.dispose())
                    } else {
                        material.dispose()
                    }
                }
            })

            renderer.dispose()
            renderer.domElement.remove()
        }
    }, [])

    useEffect(() => {
        curveRef.current?.update(coeffs.a, coeffs.b, coeffs.c)
    }, [coeffs])

    return (
        <div style={{textAlign: 'left'}}>
            <div 
            ref={moutnRef}
            style={{width: '100%', height: '70vh', minHeight: 360, borderRadius: 12, overflow: 'hidden'}}
            />
            <div style={{display: 'grid', gap: 8, maxWidth:420, marginTop: 16}}>
                {SLIDERS.map(({key, min, max, step}) => (
                    <label 
                    key={key} 
                    style={{display: 'flex', gap: 8, alignItems: 'center'}}
                    >
                        {key}:
                        <input
                            type="range"
                            min={min}
                            max={max}
                            step={step}
                            value={coeffs[key]}
                            onChange={(event) => setCoeffs({...coeffs, [key]: parseFloat(event.target.value)})}
                        />
                        <output>{coeffs[key].toFixed(1)}</output>
                    </label>
                ))}
            </div>
        </div>
    )
}