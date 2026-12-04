import { BufferGeometry, Float32BufferAttribute, Line, LineBasicMaterial } from 'three'

const SAMPLES = 200
const X_RANGE = 5

/**
 * Grafik y = ax² + bx + c di bidang XY.
 */
export class QuadraticCurve extends Line {

	constructor( a = 1, b = 0, c = 0 ) {

		const geometry = new BufferGeometry()
		geometry.setAttribute( 'position', new Float32BufferAttribute( new Float32Array( ( SAMPLES + 1 ) * 3 ), 3 ) )

		super( geometry, new LineBasicMaterial( { color: 0xa78bfa } ) )

		this.frustumCulled = false // posisi berubah tiap slider, bounding sphere lama tidak valid
		this.update( a, b, c )

		console.assert(
			Math.abs( this.geometry.attributes.position.getY( SAMPLES / 2 ) - c ) < 1e-6,
			'QuadraticCurve: x = 0 harus menghasilkan c'
		)

	}

	update( a: number, b: number, c: number ) {

		const position = this.geometry.attributes.position

		for ( let i = 0; i <= SAMPLES; i ++ ) {

			const x = - X_RANGE + ( i / SAMPLES ) * X_RANGE * 2
			position.setXYZ( i, x, a * x * x + b * x + c, 0 )

		}

		position.needsUpdate = true

	}

}