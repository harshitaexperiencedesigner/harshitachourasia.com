import * as React from "react"
import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Two dotted hands reaching for each other. Drawn as live dots on a transparent canvas.
const W = 200, H = 68, C = 3, SPLIT = 101
const DATA = "_0435_24_0195_1465502274_0188_5283204134356575426_0178_12320103362512561302246811_0173_51102002_04_332355136271717312_0168_76411003002020338452815934422249588_0162_103334022022005110254371736132006612434521_0153_3323055330304_05_301124152625433362600120705792562854_0143_15_06_43035151442031030405033117423270222030012543c4565897812_0134_12310010204014027416302602344214320223304214012132022434588758634b1_0131_3200044003054241024788a13292857322440113134223_06_21033352115577a3f_0128_123120a0022230037166864a8857ab6a43621004040133326000121324123041054222d45_0126_74315000211302250555ab45ff9a6efb6b5625050004201004212101_05_22146202342673_0121_34541062021231013376847ba9db6ac8f868ba95503002300511351_04_330262122000403395a9_0121_4434170333162168354567b49dace67b2a99699b870320021013501201000310213312003201709a3_0119_342344033435264564767a79969ba9c49877789977260021_04_3421121010023131_06_128508a8cd6_0115_6524054113347427554c89c99cc89cca7a7ca8def822400502012304463104282472200203343552669aca1_0102_200110412342152372031226543755c4b78a9771a4d79c89fb8a655332_04_2020345010362846652510102410354686cbc6_095_202120230011040006711020326381436691ba95785cfb9897a85acdfd2133040301321316631a75b6c7132822034111635239c897_085_1_04_51401_04_6002042021255311136455117743758b975daa89fa8475ba9ecaf1850203_05_3410244d944fa6232800103432023433677bf4_079_22004151_04_3002313022402113021113526041853496768bae8bc79c7b8eacebfdffb40542431312100024526cba4b078f37124353210033036736d4_069_304032050002010001202002027021104042330201243134447937b5b97bbed9adbac7dce6f9c94143204032000103310233d8a8ada7f674416ed0005020034389a_063_1001222025020012000102121014001_44_211431333213240163577b73abb8a698f6b989eaf98bf71_05_13417231710400030019aebfcdfdddfdb89fca1511022622ad5_054_632_05_300020320026100022320300_24_013713325223313330036234228588a788cd89f9c8daebcbef9_09_37443731240106041498acdffcacdfcaffcfde9a656532844e1_051_114_05_40030432104400041262214344022206172253203213304531_34_4529a99b9aefcbffdcefcfcdf4_010_3434346255430060136dcb95b3fee8bfffeab9fcbdb280133f7_050_510300040003070312600131024224560522504952622660731444224371782b4b75bda9ca5a9c5cbadbffe6_012_23612a1291311020204bf40008ddfbeefffb9fcda9c602533eb_044_30001000402_06_310142023121501777466459248054421013110540051161546864d5fbb88ececabfffcf7d7_015_363672673_04_3545ac81009eaf9fc7fff6dccfeb7446223c_021_2103325112203302_04_200125000401011203030006041041013566567658765576330254144201012156356759a77bd6d8c9cc99d9befef4_017_3657c83004205161277f105ffacedffeffecf6eff99622049_017__15_33030013233_04_11010102040423101001200206041104174585336776436896_34_24102014303015368557b49ba6ada8b9ffafb_f4_3_020_463c981106132332edc13eccdf59fee8fdacfea6975624b5_010_4103030050432000303232001015440042034450201102122111464416878261768257657544402332224540114063a3657a57a978993d8fbffebffe_023_1005b853100122111989aefce33c5aafbbdaf89047a52cf_07_12210002205134472302503_06_1030051101221100011102402134a685887151157978645593635121413332001076768ab66c7fadeaafb9_f4_dfe1_029_33442121122196efcae608d9bffce8fce1048542f4_05_6_05_1162128569b55345251_06_72356621763006_04_130005243bd889d491867722764672357152242142321208a42988ceda4dfcfbcebefcaff2_033_230401232464dcbe9004fedf789b9a200a55799_05_12011445ae796aaa763d6755b100730035b84eab04000503040434155d7fecef6a748f64057866652335504221206530579bcace77fccf7cc_f5_bfd2_036_336123444365dc80002be799c9ef3000d54ba_05_4688c5beb87ec79d5b98c8a9c70206400339ee90002013202113401448dcc9ba69c5440a553247555228211724013022b888ba9fef89fefccffdfcc8_040_95324071149a50001efdf9b9abd0023654b6_05_3aabdff692541135016d8c9f90403701298c83010108213053065266c9fafad4d666595985867667943136181243134c999cc9b7df9caffabefef2_042_3762277717fb_04_decaa8deff_04_6896f5_025_439a5205ac2058c_06_153633311236a7dbaccd85b5a8d6b5b99e96a6aa9355441446842c689dfc79b6fda97cfed82_044_3621718749d30008ceff5_f4__05_47942_029_86b6c8b51720030133474123081266bcb5cefeb9987e4ac79a65864849a48553569655b878ac9e9fef7_f4_d95_048_5407c594ae_04_5ffcbceff2_039_6bfda4c97_05_1426a6402340589cdba7acafbba75a869cc4d7572a3a945796522b6dabcbdecdaefbfffb92_049_4944c55a7c20002fbbc3afda_040_758ad740050304816d98376869859e949cc9_c6_bd7a87fabae97843476557577876cf9bafddfeb8ec2_051_16cbe746ca3_04_59ff76ec3_040_77b87200215533bb98e69b9a69c9b7adc9acfcffb6cc89d9aa7c4b68679664644875cc5dddecfffeca6_053_36c88b76093_04_4bfe6dafa_039_8471_04_335378c7d6adcabe8afbfc9cccffcdfef7dc8dfbe86a4ca39aad959c796b4eafaffdf9dfa3_055_28a5cb26972_04_48ffd7fe9_038_830330040426aaa778bcffac7b3bf8ecb8aabfea87ab9cfeacc9c99968ab9aea88976bffeefcfcb71_057_578b32b637_05_16eea8ddd_036_202162242236db3dbd7bfdccff8bfb88ea9c9f9c9ac_05_273cf8ea66a893b67377dd6cfdedd9e92_059_2795000687_06_aff279ee5_034_64642054543fab9f84fcbfafefda8accd8abe978bcb7_09_648bb87f7b7cb9a69ab9eefff71_062_19_013_49f5399f4_031_32a2217706546a9afb54048bccef3cdf9fffa8aed4dd5_015_855fbcac897aafb6f9d82_081_400045_031_4400500415566cbca821303365d6afdefae8fccab8b64_019_414567adccabdfe3_0120_91722551005893a869720206188778cffbcffecdd71_027_42232473_0122_444014101074ba3228cc_14_25b5084379ec78bab2_0159_74412061998d33436bd4124609b72312669bcbd2_0161_288d8ae9d74075aa9888b74506a724a54c854_0165_4658bba1372cb8d0484bf5526f9077a22_0166_230a4d70789abc630006bffbbf6ee54_0169_11268ca2688baf500312aafb776254_0170_104bda9533aed40015145ed_0177_53c64ca5467b3001833e8f5_0177_14988f63248f00015ad9f9_0178_19fea7024d970006b7d8d4_0177_5113489052ce1000657ee82_0178_3359e278775_04_5b379a_0179_32298813ac3_04_13406c_0179_321bca129b1_05_2123c1_0178_a12ab21088_05_22000b1_0178_3126a616a9_05_435258_0181_8af41394_06_4415_0181_96887573_0193_310001_0266_"
function decode() {
    const hex = DATA.replace(/_(.)(\d+)_/g, (_m, ch, n) => ch.repeat(parseInt(n, 10)))
    const pts: number[] = []
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const v = (parseInt(hex[j * W + i] || "0", 16) || 0) / 15; if (v > 0.07) pts.push(i, j, v) }
    return pts
}

interface Props { color: string; reach: number; float: number; scatter: boolean; vignette: number; bias: number; leftFade: number; rightFade: number; style?: React.CSSProperties }

/** @framerSupportedLayoutWidth any-prefer-fixed  @framerSupportedLayoutHeight any-prefer-fixed */
export default function PixelHands({ color, reach, float, scatter, vignette = 0.6, bias = 0.08, leftFade = 0.35, rightFade = 0.2, style }: Props) {
    const wrap = useRef<HTMLDivElement>(null)
    const cvs = useRef<HTMLCanvasElement>(null)
    const live = RenderTarget.current() === RenderTarget.preview

    useEffect(() => {
        const el = wrap.current, c = cvs.current
        if (!el || !c) return
        const ctx = c.getContext("2d")!
        const pts = decode()
        let raf = 0, visible = true, mx = -1e9, my = -1e9, appear = live ? 0 : 1
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        const amp = reduce ? 0.35 : 1
        const draw = (now: number) => {
            const w = el.clientWidth, h = el.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2)
            if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr) }
            const s = Math.min(w / (W * C), h / (H * C)) * dpr * 0.9
            const ox = (c.width - W * C * s) / 2, oy = (c.height - H * C * s) / 2
            ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.width, c.height)
            const t = live ? now / 1000 : 0
            // hands breathe toward each other; the gap between fingertips opens and closes
            const g = (Math.sin(t * 0.55) * 0.5 + 0.5) * reach * amp
            const L = { x: g - reach * 0.5, y: Math.sin(t * 0.47) * float * amp }
            const R = { x: -g + reach * 0.5, y: Math.sin(t * 0.39 + 1.7) * float * amp }
            ctx.fillStyle = color
            ctx.beginPath()
            const r0 = C / Math.sqrt(Math.PI) * 0.95 * s
            const pmx = mx * dpr, pmy = my * dpr, rad = 70 * dpr
            for (let k = 0; k < pts.length; k += 3) {
                const i = pts[k], j = pts[k + 1], v = pts[k + 2]
                const o = i < SPLIT ? L : R
                // dots assemble on entry, rising from slightly below with a stagger
                const delay = ((i * 7 + j * 13) % 97) / 97 * 0.5
                const a = Math.max(0, Math.min(1, (appear - delay) / 0.5))
                if (a <= 0) continue
                let x = ox + ((i + 0.5) * C + o.x) * s, y = oy + ((j + 0.5) * C + o.y + (1 - a) * 18) * s
                if (scatter && live) { const dx = x - pmx, dy = y - pmy, d2 = dx * dx + dy * dy; if (d2 < rad * rad) { const f = (1 - Math.sqrt(d2) / rad) * 10 * dpr; const d = Math.sqrt(d2) || 1; x += dx / d * f; y += dy / d * f } }
                // edge fade tied to the drawing itself: dots shrink away toward both arm ends
                const u = i / W
                const fl = leftFade > 0 ? Math.min(1, u / leftFade) : 1
                const fr = rightFade > 0 ? Math.min(1, (1 - u) / rightFade) : 1
                const ef = Math.min(fl, fr)
                if (ef <= 0.02) continue
                const r = r0 * Math.sqrt(v) * a * (ef * ef * (3 - 2 * ef))
                ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2)
            }
            ctx.fill()
            // vignette: keep the dots inside a soft oval, fading hardest on the left where the headline sits
            if (vignette > 0) {
                const cx = c.width * (0.5 + bias), cy = c.height * 0.5, rx = c.width * 0.5, ry = c.height * 0.5
                ctx.save()
                ctx.globalCompositeOperation = "destination-in"
                ctx.translate(cx, cy); ctx.scale(1, ry / rx)
                const g2 = ctx.createRadialGradient(0, 0, rx * (1 - vignette) * 0.55, 0, 0, rx * 1.02)
                g2.addColorStop(0, "rgba(0,0,0,1)"); g2.addColorStop(0.55, "rgba(0,0,0,0.85)"); g2.addColorStop(1, "rgba(0,0,0,0)")
                ctx.fillStyle = g2; ctx.fillRect(-cx, -cy / (ry / rx), c.width, c.height / (ry / rx))
                ctx.restore()
                // extra horizontal falloff on the left edge
                ctx.save(); ctx.globalCompositeOperation = "destination-in"
                // destination-in clears anything the fill doesn't cover, so the mask must span the whole canvas
                const lg = ctx.createLinearGradient(0, 0, c.width, 0)
                lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(Math.max(0.001, Math.min(0.6, leftFade)), "rgba(0,0,0,1)"); lg.addColorStop(Math.max(0.62, 1 - rightFade), "rgba(0,0,0,1)"); lg.addColorStop(1, "rgba(0,0,0,0)")
                ctx.fillStyle = lg; ctx.fillRect(0, 0, c.width, c.height); ctx.restore()
            }
        }
        const loop = (now: number) => {
            raf = requestAnimationFrame(loop)
            if (!visible) return
            if (appear < 1.01) appear = Math.min(1.01, appear + 0.012)
            try { draw(now) } catch (e) {}
        }
        const onMove = (e: PointerEvent) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top }
        const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (!visible && live) appear = 0 }, { threshold: 0.15 })
        io.observe(el)
        draw(performance.now())
        if (live) { raf = requestAnimationFrame(loop); window.addEventListener("pointermove", onMove, { passive: true }) }
        return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("pointermove", onMove) }
    }, [color, reach, float, scatter, vignette, bias, leftFade, rightFade, live])

    return (
        <div ref={wrap} style={{ ...style, position: "relative", width: "100%", height: "100%" }}>
            <canvas ref={cvs} style={{ width: "100%", height: "100%", display: "block" }} />
        </div>
    )
}

PixelHands.defaultProps = { color: "#E8F0F7", reach: 22, float: 6, scatter: true, vignette: 0.6, bias: 0.08, leftFade: 0.35, rightFade: 0.2 }

addPropertyControls(PixelHands, {
    color: { type: ControlType.Color, title: "Dots", defaultValue: "#E8F0F7" },
    reach: { type: ControlType.Number, title: "Reach", min: 0, max: 60, unit: "px", defaultValue: 22 },
    float: { type: ControlType.Number, title: "Float", min: 0, max: 30, unit: "px", defaultValue: 6 },
    scatter: { type: ControlType.Boolean, title: "Cursor Scatter", defaultValue: true },
    vignette: { type: ControlType.Number, title: "Vignette", min: 0, max: 1, step: 0.05, defaultValue: 0.6 },
    bias: { type: ControlType.Number, title: "Vignette Shift", min: -0.3, max: 0.3, step: 0.01, defaultValue: 0.08 },
    leftFade: { type: ControlType.Number, title: "Left Fade", min: 0, max: 0.6, step: 0.05, defaultValue: 0.35 },
    rightFade: { type: ControlType.Number, title: "Right Fade", min: 0, max: 0.38, step: 0.02, defaultValue: 0.2 },
})
