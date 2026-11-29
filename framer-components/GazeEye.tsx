import * as React from "react"
import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
import { motion, useReducedMotion } from "framer-motion"

// Halftone eye redrawn from a 5px dot grid. The iris glides under the lids and follows the cursor.
const M = {"W": 600, "H": 340, "C": 5, "px": 1, "py": 0, "gw": 119, "gh": 68, "irisN": 35, "irisX0": 247, "irisY0": 105, "iris": [335, 193, 84], "R": [508, 182], "up": [342.6298683104511, 359.64976183804987, 242.70706280645106], "lo": [315.62071846282373, 37.34057365636313, 240.69926795657324]}
const SOCK = "_0419_1010010101_0106_1002_16_212_0106_20302_14_2020303_091_2000110203030323_26__37_02021_088_2112030303033633352_38_02111_082_30202_37_54453535_314__24_03_078_303022434455455565654435353434435342425223_072_2020_36_46456565_64_5654545453454545353534_36__067_120303033444666353536_44_5463635344654343434243434303_061_302112_36_4566657775_316_5_44_554735353545433302_059_30211233433567763332130002200443116170_47_66373636455333_057_2033_25_733746644_07_60_64_777b_710_6403_44__66_5362221_052_2020_26_74754440003_64_b76aebeb7beeedcebe89bba677636467446653221_052_23_25_62564454_04_235777cbb69cecd7edeeccdec_b6_cc7676_56_75252221_048_11333222355543000455756ccc5cb759dddb_d5_cddd8bbdcdcdccc7666545665362211_044_1012133526554630005558bb756c756b858aebb6_d4_ceda9ecececdd_c4_b96550665652121_043_202_34_454432000456668bbb74cc747b647bbb87ddbcce59cece_c8_bc9654544766332_044_203576544_04_13b7a9658bbb39ec_74_54577716c7cf719fbfbe7eddecfbfbb957131_65_3_039_110_34_66644_04_137babb9648777378344350404331637704678afbbbedcebfbfbba77334735664_039_13536675111_05_177cafa9713562111_05_100100013401415c888edd_f5_afbfba7332134664_035_21133454441_04_222101135887301012102_017_12564338bbcebfafafabba8333_45_3_035_233453742_04_2375210010112100011101_023_7399bbfa_f7_c99333243344_031_30234563342_04_1377a861_010_11_030_99baafafffbecb9331442453_031_333422633_04_148883a66_011_1_033_99afb_f5_db8_45_2433_029_333572003_05_48bb872_050__b5_eddeb8_45_13331_026_3334542_07_58bb3b32_052_bbfffddebb8764413_027_233574443_07_5_060_cccdffeb775_44_2_025_203585442_05_5_65_31_058_ccdfdecb97645621_022_122565442_05_59b9555_061_bc_d4_8776447621_021_23336541_05_35665_066_cddd8886555631_022_347771_07_4_070_cec8777664461_019_2024677400013_44__071_bebaa5474262_020_35677030001377_074_abbb66733662_017_5434664_017_2_066_aa9843312332_016_3535731_084_48874532112_015_1234344_04_21_011_2_067_4245766310012_016_33575000121_09_1_068_7_46_5121_017_12257531013_09_1131_066_e877535724111_015_13346430303_010_655_066_ebf8_76_241_015_1236204_015_46_066_fffbb8655636221_014_12203631_014_445_064__f4_cb432303541_015_1_24_575564_010_40445_062_fffecb78321366621_015_145645441_05_453334000445_060_fffecb76131213111_019_12_14_454557745301654446d_056_fffedd855_18__022__25_4644434361567550457d_054_feffd8764233120201_025_23203_25_167764044676dd_050_eee7eba97632332002_026_2333_25_3532235_47_7cc_048_fbb98a75332303102_027_220030202113233315_74_13268eb_044__f4_9787531233303_025_12_07_302_14_20_35_6333123377aa_040_ebfaf975573543332_041_12000333463377333145889a_034_ddeb9a888643231320002_039_1102010333446635772202469ab9_028__b5_99796654332331_052_33553553473111445_94_bb_022__a7_9_74_553331310001_047_30304233533473743_44_337_a4_bbbaa_08__b5_a8997977463766552413_054_3000303023348_77_4337373b_a7__b4_7_b4_a88775553345636011020001_050_20002030223626377765_74_34374_75_65b47773b7b8774353622212232_065_202622125643577335667665356767679667441333112211120301_064_211222121543336412254532313465663456_44_333121100121_067_10_14_011121312111241212111212221_24_5143_24_001221_075_121212121212_14_21212123611222020220010011_077_202020202022210202020_29_02002_096_110030302020211100202010002_093_12_04_3000302112_0408_"
const IRIS = "_094_11_033_11_026__16__028_13_85_1_027_37bbdffb1_025_447efffe771_025_47e_f4_b54_026_4cefffb5455_024_35cbd650055_024_335353004554_031_4554_010_2443_018__46_31_05_27333_016_466564431_05_27330003_013_6778973721_04_283320333_012_8889878351_04_238332743_011_2898897432102012877374551_010_6_84_978351020233787331561_08_4878764443210400277a_77_4_05_147a899774835102200133a777998ba6667b7b775677746200240001_74_a98_b9__79_33001600244_76_8b7bbc7cb75777668441000473213577a9778bbcbb7c777a977754_04_17200046_75_b776c_75_8_75_44_05_49420046_74_cc75787c887_64_55_07_7a300046_79_87875665522_07_179333446_77_47875766753_09_28aa_44_67477838884756775_011_27a87444574738383768892_013_169ac999673737aa98772_016_276b8d9c9caac9a54_020_2386a7a8987621_024_12_34_21_013_"
function unpack(rle: string, n: number) {
    const hex = rle.replace(/_(.)(\d+)_/g, (_m, ch, cnt) => ch.repeat(parseInt(cnt, 10))), out = new Float32Array(n)
    for (let i = 0; i < n; i++) out[i] = (parseInt(hex[i] || "0", 16) || 0) / 15
    return out
}

interface Props { dotColor: string; background: string; range: number; float: number; blink: boolean; style?: React.CSSProperties }

/** @framerSupportedLayoutWidth fixed  @framerSupportedLayoutHeight fixed */
export default function GazeEye({ dotColor, background, range, float, blink, style }: Props) {
    const wrap = useRef<HTMLDivElement>(null)
    const cvs = useRef<HTMLCanvasElement>(null)
    const floatEl = useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const isCanvas = RenderTarget.current() !== RenderTarget.preview

    useEffect(() => {
        const el = wrap.current, c = cvs.current
        if (!el || !c) return
        const sock = unpack(SOCK, M.gw * M.gh), iris = unpack(IRIS, M.irisN * M.irisN)
        const ctx = c.getContext("2d")!
        let raf = 0, alive = true, visible = true
        let tx = 0, ty = 0, x = 0, y = 0, lastMove = 0, blinkT = -1, nextBlink = performance.now() + 2500
        const k = M.C / Math.sqrt(Math.PI) * 1.05

        const opening = (s: number) => {
            const [ux, uy, ur] = M.up, [lx, ly, lr] = M.lo
            ctx.beginPath()
            ctx.arc(ux * s, uy * s, ur * s, 0, Math.PI * 2)
            ctx.clip()
            ctx.beginPath()
            ctx.arc(lx * s, ly * s, lr * s, 0, Math.PI * 2)
            ctx.clip()
        }

        const draw = (now: number) => {
            const w = el.clientWidth, h = el.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2)
            if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr) }
            const s = Math.min(w / M.W, h / M.H) * dpr
            const ox = (c.width - M.W * s) / 2, oy = (c.height - M.H * s) / 2
            ctx.setTransform(1, 0, 0, 1, 0, 0)
            ctx.clearRect(0, 0, c.width, c.height)
            ctx.setTransform(1, 0, 0, 1, ox, oy)
            ctx.fillStyle = dotColor
            // lids and lashes
            ctx.beginPath()
            for (let j = 0; j < M.gh; j++) for (let i = 0; i < M.gw; i++) {
                const v = sock[j * M.gw + i]; if (v < 0.04) continue
                const r = k * Math.sqrt(v) * s, cx = (M.px + i * M.C + M.C / 2) * s, cy = (M.py + j * M.C + M.C / 2) * s
                ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, Math.PI * 2)
            }
            ctx.fill()
            // eyeball
            ctx.save(); opening(s)
            ctx.fillStyle = dotColor; ctx.fillRect(0, 0, M.W * s, M.H * s)
            const [icx, icy, ir] = M.iris
            const dx = x, dy = y
            ctx.fillStyle = background
            ctx.beginPath(); ctx.arc((icx + dx) * s, (icy + dy) * s, ir * s, 0, Math.PI * 2); ctx.fill()
            ctx.fillStyle = dotColor; ctx.beginPath()
            for (let j = 0; j < M.irisN; j++) for (let i = 0; i < M.irisN; i++) {
                const v = iris[j * M.irisN + i]; if (v < 0.04) continue
                const r = k * Math.sqrt(v) * s, cx = (M.irisX0 + dx + i * M.C + M.C / 2) * s, cy = (M.irisY0 + dy + j * M.C + M.C / 2) * s
                ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, Math.PI * 2)
            }
            ctx.fill()
            // soft shadow under the upper lid
            const [ux, uy, ur] = M.up
            const g = ctx.createRadialGradient(ux * s, uy * s, (ur - 16) * s, ux * s, uy * s, ur * s)
            g.addColorStop(0, "rgba(7,14,30,0)"); g.addColorStop(1, "rgba(7,14,30,0.55)")
            ctx.fillStyle = g; ctx.fillRect(0, 0, M.W * s, M.H * s)
            // blink: the upper lid sweeps down along its own curve, with a dotted lash edge
            if (blinkT >= 0) {
                const p = Math.sin(Math.min(1, (now - blinkT) / 240) * Math.PI)
                const sh = 172 * p
                ctx.beginPath()
                ctx.rect(0, 0, M.W * s, M.H * s)
                ctx.moveTo((ux + ur) * s, (uy + sh) * s)
                ctx.arc(ux * s, (uy + sh) * s, ur * s, 0, Math.PI * 2)
                ctx.fillStyle = background
                ctx.fill("evenodd")
                ctx.beginPath()
                ctx.arc(ux * s, (uy + sh) * s, ur * s, Math.PI * 1.15, Math.PI * 1.85)
                ctx.setLineDash([0.1, 5 * s]); ctx.lineCap = "round"; ctx.lineWidth = 3.2 * s
                ctx.strokeStyle = dotColor; ctx.stroke(); ctx.setLineDash([])
                if (now - blinkT > 240) blinkT = -1
            }
            ctx.restore()
        }

        const loop = (now: number) => {
            if (!alive) return
            if (!isCanvas) {
                if (now - lastMove > 2600) { // idle: drift slowly
                    const t = now / 1000
                    tx = Math.sin(t * 0.7) * range * 0.55; ty = Math.sin(t * 0.43 + 1) * range * 0.22
                }
                if (blink && now > nextBlink && blinkT < 0) { blinkT = now; nextBlink = now + 3200 + Math.random() * 3500 }
            }
            raf = requestAnimationFrame(loop)
            x += (tx - x) * 0.08; y += (ty - y) * 0.08
            // slow floating drift (two out-of-phase sines so it never repeats a straight line)
            if (!isCanvas && floatEl.current) {
                const t = now / 1000, amp = reduce ? float * 0.35 : float
                const fx = Math.sin(t * 0.42) * amp * 1.6 + Math.sin(t * 0.17 + 2) * amp * 0.8
                const fy = Math.sin(t * 0.55 + 1) * amp + Math.sin(t * 0.23) * amp * 0.6
                const rot = Math.sin(t * 0.31 + 0.5) * 2.2
                floatEl.current.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`
            }
            if (blinkT >= 0 && now - blinkT > 260) blinkT = -1
            if (visible) { try { draw(now) } catch (e) { blinkT = -1 } }
        }

        const onMove = (e: PointerEvent) => {
            const b = el.getBoundingClientRect()
            const ex = b.left + b.width * (M.iris[0] / M.W), ey = b.top + b.height * (M.iris[1] / M.H)
            let vx = e.clientX - ex, vy = e.clientY - ey
            const d = Math.hypot(vx, vy) || 1, reach = Math.min(1, d / 260)
            vx = (vx / d) * reach; vy = (vy / d) * reach
            // keep the iris inside the almond: wider sideways, shallow up/down
            tx = vx * range * (vx > 0 ? 0.82 : 1); ty = vy * range * 0.4
            lastMove = performance.now()
        }
        const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting }, { rootMargin: "100px" })
        io.observe(el)
        if (!isCanvas) window.addEventListener("pointermove", onMove, { passive: true })
        draw(performance.now())
        raf = requestAnimationFrame(loop)
        return () => { alive = false; cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("pointermove", onMove) }
    }, [dotColor, background, range, float, blink, reduce, isCanvas])

    const still = isCanvas
    return (
        <motion.div
            ref={wrap}
            style={{ ...style, width: "100%", height: "100%", position: "relative" }}
            initial={still ? false : { opacity: 0, scale: 0.92, y: 12 }}
            whileInView={still ? undefined : { opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
            <div ref={floatEl} style={{ position: "absolute", inset: 0, willChange: "transform" }}>
                <canvas ref={cvs} style={{ width: "100%", height: "100%", display: "block" }} />
            </div>
        </motion.div>
    )
}

GazeEye.defaultProps = { dotColor: "#EEF3ED", background: "#070E1E", range: 85, float: 14, blink: true }

addPropertyControls(GazeEye, {
    dotColor: { type: ControlType.Color, title: "Dots", defaultValue: "#EEF3ED" },
    background: { type: ControlType.Color, title: "Iris / BG", defaultValue: "#070E1E" },
    range: { type: ControlType.Number, title: "Gaze Range", min: 20, max: 100, defaultValue: 85 },
    float: { type: ControlType.Number, title: "Float", min: 0, max: 40, unit: "px", defaultValue: 14 },
    blink: { type: ControlType.Boolean, title: "Blink", defaultValue: true },
})
