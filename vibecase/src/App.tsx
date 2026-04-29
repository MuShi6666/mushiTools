import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Image, Music, Code, LayoutGrid, Type, Key, Clock,
  Upload, Copy, Check, Download, X, Lock, Unlock, 
  RefreshCw, GitBranch, ArrowLeft
} from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import mermaid from 'mermaid'

const features = [
  { id: 'base64', title: 'Base64转换', desc: '图片转Base64编码', icon: <Code size={32} />, color: 'from-purple-500 to-pink-500' },
  { id: 'decode', title: 'Base64解码', desc: '文本Base64解码', icon: <Unlock size={32} />, color: 'from-purple-500 to-cyan-500' },
  { id: 'decodeImage', title: '图片解码', desc: 'Base64图片解码', icon: <Image size={32} />, color: 'from-cyan-500 to-blue-500' },
  { id: 'convert', title: '格式转换', desc: '图片格式互转', icon: <Image size={32} />, color: 'from-blue-500 to-indigo-500' },
  { id: 'grid', title: '九宫格切图', desc: '图片分割工具', icon: <LayoutGrid size={32} />, color: 'from-indigo-500 to-purple-500' },
  { id: 'audio', title: '音频转换', desc: '音频格式转换', icon: <Music size={32} />, color: 'from-pink-500 to-red-500' },
  { id: 'password', title: '密码生成', desc: '随机密码生成', icon: <Lock size={32} />, color: 'from-green-500 to-teal-500' },
  { id: 'flowchart', title: '流程图', desc: 'Mermaid图表', icon: <GitBranch size={32} />, color: 'from-orange-500 to-yellow-500' },
  { id: 'json', title: 'JSON格式化', desc: 'JSON格式化工具', icon: <Type size={32} />, color: 'from-teal-500 to-cyan-500' },
  { id: 'jwt', title: 'JWT解码', desc: 'JWT解析验证', icon: <Key size={32} />, color: 'from-yellow-500 to-orange-500' },
  { id: 'cron', title: 'Cron表达式', desc: 'Cron生成器', icon: <Clock size={32} />, color: 'from-amber-500 to-yellow-500' },
]

function Base64Converter({ onBack }: { onBack: () => void }) {
  const [base64, setBase64] = useState('')
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    onDrop: async (files) => {
      const file = files[0]
      if (!file) return
      setIsProcessing(true)
      const reader = new FileReader()
      reader.onload = () => {
        const result = reader.result as string
        setBase64(result)
        setImagePreview(result)
        setIsProcessing(false)
      }
      reader.readAsDataURL(file)
    }
  })

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(base64)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto w-full space-y-6"
      >
        <h2 className="text-3xl font-bold gradient-text">图片转 Base64</h2>
        
        <div 
          {...getRootProps()} 
          className={`breathing-border rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${isDragActive ? 'scale-[1.02]' : ''}`}
        >
          <input {...getInputProps()} />
          <div className="glass-card p-12">
            <Upload className="mx-auto mb-4 text-purple-400" size={48} />
            <p className="text-gray-400">{isDragActive ? '释放文件开始转换' : '拖拽图片到这里 或 点击选择'}</p>
            <p className="text-gray-500 text-sm mt-2">支持 PNG, JPG, WebP, AVIF</p>
          </div>
        </div>

        {isProcessing && <div className="text-center text-purple-400">处理中...</div>}

        {base64 && !isProcessing && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-6 space-y-4">
            {imagePreview && (
              <div className="flex justify-center"><img src={imagePreview} alt="Preview" className="max-h-48 rounded-lg" /></div>
            )}
            <textarea value={base64} readOnly className="w-full h-32 bg-black/30 border border-white/10 rounded-lg p-3 text-sm font-mono text-gray-300 resize-none" />
            <div className="flex gap-3">
              <button onClick={copyToClipboard} className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg">
                {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? '已复制!' : '复制代码'}
              </button>
              <button onClick={() => { setBase64(''); setImagePreview(null) }} className="px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg"><X size={18} /></button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

function Base64Decoder({ onBack }: { onBack: () => void }) {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  const decode = () => {
    try {
      const cleaned = input.replace(/\s/g, '').replace(/^data:[^;]+;base64,/, '')
      setOutput(atob(cleaned))
      setError('')
    } catch { setError('解码失败'); setOutput('') }
  }
  const encode = () => { try { setOutput(btoa(input)); setError('') } catch { setError('编码失败') } }

  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto w-full space-y-6">
        <h2 className="text-3xl font-bold gradient-text">Base64 编解码</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex justify-between"><label className="text-gray-400">输入</label><button onClick={() => { setInput(''); setOutput(''); setError('') }} className="text-xs text-gray-500 hover:text-white">清空</button></div>
            <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="输入文本或Base64..." className="w-full h-64 bg-black/30 border border-white/10 rounded-lg p-4 font-mono text-sm text-gray-300 resize-none" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between"><label className="text-gray-400">输出</label><button onClick={() => navigator.clipboard.writeText(output)} disabled={!output} className="text-xs text-gray-500 hover:text-white disabled:opacity-50">复制</button></div>
            <div className="w-full h-64 bg-black/30 border border-white/10 rounded-lg p-4 font-mono text-sm text-green-400 overflow-auto">{error || output || '结果'}</div>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={decode} className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg">解码</button>
          <button onClick={encode} className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg">编码</button>
        </div>
      </motion.div>
    </div>
  )
}

function Base64ImageDecoder({ onBack }: { onBack: () => void }) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [base64, setBase64] = useState('')
  const [error, setError] = useState('')

  const { getRootProps, getInputProps } = useDropzone({ accept: { 'text/plain': ['.txt'] }, onDrop: (files) => { const f = files[0]; if (!f) return; const r = new FileReader(); r.onload = () => decodeBase64(r.result as string); r.readAsText(f) } })

  const decodeBase64 = (input: string) => {
    try {
      const cleaned = input.replace(/\s/g, '').replace(/^data:[^;]+;base64,/, '')
      atob(cleaned)
      setImageUrl(`data:image/png;base64,${cleaned}`)
      setBase64(cleaned); setError('')
    } catch { setError('解码失败'); setImageUrl(null) }
  }

  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto w-full space-y-6">
        <h2 className="text-3xl font-bold gradient-text">Base64 图片解码</h2>
        <div {...getRootProps()} className="breathing-border rounded-2xl">
          <input {...getInputProps()} />
          <div className="glass-card p-8 text-center cursor-pointer"><Upload className="mx-auto mb-4 text-purple-400" size={48} /><p className="text-gray-400">拖拽或点击选择</p></div>
        </div>
        <div className="glass-card p-6 space-y-4">
          <label className="text-gray-400">Base64字符串</label>
          <textarea value={base64} onChange={(e) => { setBase64(e.target.value); if (e.target.value) decodeBase64(e.target.value) }} placeholder="粘贴Base64..." className="w-full h-32 bg-black/30 border border-white/10 rounded-lg p-4 font-mono text-sm text-gray-300 resize-none" />
        </div>
        {error && <div className="text-red-400 text-sm text-center">{error}</div>}
        {imageUrl && (
          <div className="glass-card p-6 space-y-4">
            <div className="flex justify-center"><img src={imageUrl} alt="Decoded" className="max-h-64 rounded-lg" /></div>
            <div className="flex gap-3">
              <button onClick={() => { const l = document.createElement('a'); l.href = imageUrl; l.download = 'decoded.png'; l.click() }} className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg flex items-center justify-center gap-2"><Download size={18} />下载</button>
              <button onClick={() => { setImageUrl(null); setBase64('') }} className="px-6 bg-white/10 hover:bg-white/20 rounded-lg"><X size={18} /></button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

function ImageConverter({ onBack }: { onBack: () => void }) {
  const [file, setFile] = useState<File | null>(null)
  const [converted, setConverted] = useState<string | null>(null)
  const [targetFormat, setTargetFormat] = useState('png')

  const { getRootProps, getInputProps } = useDropzone({ accept: { 'image/*': [] }, onDrop: (files) => setFile(files[0] || null) })

  const handleConvert = () => {
    if (!file) return
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const img = new window.Image()
    img.onload = () => { canvas.width = img.width; canvas.height = img.height; ctx.drawImage(img, 0, 0); setConverted(canvas.toDataURL(`image/${targetFormat === 'jpg' ? 'jpeg' : targetFormat}`)) }
    img.src = URL.createObjectURL(file)
  }

  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto w-full space-y-6">
        <h2 className="text-3xl font-bold gradient-text">图片格式转换</h2>
        <div {...getRootProps()} className="breathing-border rounded-2xl">
          <input {...getInputProps()} />
          <div className="glass-card p-8 text-center cursor-pointer"><Upload className="mx-auto mb-4 text-cyan-400" size={48} /><p className="text-gray-400">选择或拖拽图片</p></div>
        </div>
        {file && (
          <div className="glass-card p-6 space-y-4">
            <div className="flex justify-between"><span className="text-gray-300">{file.name}</span><button onClick={() => { setFile(null); setConverted(null) }}><X size={18} /></button></div>
            <div className="flex gap-2">{['png', 'jpg', 'webp', 'avif'].map(fmt => (<button key={fmt} onClick={() => setTargetFormat(fmt)} className={`px-4 py-2 rounded-lg ${targetFormat === fmt ? 'bg-purple-600' : 'bg-white/10'}`}>{fmt.toUpperCase()}</button>))}</div>
            <button onClick={handleConvert} className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white py-3 rounded-lg">开始转换</button>
            {converted && <div className="space-y-3"><img src={converted} alt="Converted" className="w-full rounded-lg" /><a href={converted} download={`converted.${targetFormat}`} className="flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg"><Download size={18} />下载</a></div>}
          </div>
        )}
      </motion.div>
    </div>
  )
}

function GridSplitter({ onBack }: { onBack: () => void }) {
  const [image, setImage] = useState<string | null>(null)
  const [splits, setSplits] = useState<string[]>([])

  const { getRootProps, getInputProps } = useDropzone({ accept: { 'image/*': [] }, onDrop: (files) => { const f = files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { setImage(r.result as string); generateGrid(r.result as string) }; r.readAsDataURL(f) } })

  const generateGrid = (src: string) => {
    const img = new window.Image()
    img.onload = () => {
      const c = document.createElement('canvas')
      const ctx = c.getContext('2d')!
      const size = Math.min(img.width, img.height)
      const p = size / 3
      const parts: string[] = []
      for (let r = 0; r < 3; r++) for (let c2 = 0; c2 < 3; c2++) { c.width = p; c.height = p; ctx.clearRect(0, 0, p, p); ctx.drawImage(img, c2 * p, r * p, p, p, 0, 0, p, p); parts.push(c.toDataURL('image/png')) }
      setSplits(parts)
    }
    img.src = src
  }

  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto w-full space-y-6">
        <h2 className="text-3xl font-bold gradient-text">九宫格切图</h2>
        {!image && <div {...getRootProps()} className="breathing-border rounded-2xl"><input {...getInputProps()} /><div className="glass-card p-8 text-center cursor-pointer"><LayoutGrid className="mx-auto mb-4 text-purple-400" size={48} /><p className="text-gray-400">上传图片自动分割</p></div></div>}
        {image && <div className="glass-card p-6 space-y-4"><img src={image} alt="Original" className="w-full rounded-lg" />{splits.length > 0 && <div className="grid grid-cols-3 gap-2">{splits.map((s, i) => <a key={i} href={s} download={`part-${i + 1}.png`}><img src={s} alt={`p${i}`} className="w-full rounded-lg cursor-pointer hover:opacity-80" /></a>)}</div>}<div className="flex gap-3"><button onClick={() => splits.forEach((u, i) => { const l = document.createElement('a'); l.download = `grid-${i + 1}.png`; l.href = u; l.click() })} className="flex-1 bg-purple-600 text-white py-3 rounded-lg flex items-center justify-center gap-2"><Download size={18} />下载全部</button><button onClick={() => { setImage(null); setSplits([]) }} className="px-4 bg-white/10 rounded-lg"><X size={18} /></button></div></div>}
      </motion.div>
    </div>
  )
}

function AudioConverter({ onBack }: { onBack: () => void }) {
  const [file, setFile] = useState<File | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [sampleRate, setSampleRate] = useState(44100)
  const [error, setError] = useState('')

  const { getRootProps, getInputProps } = useDropzone({ accept: { 'audio/*': [], 'video/*': [] }, onDrop: (files) => { const f = files[0]; if (f) { setFile(f); setAudioUrl(URL.createObjectURL(f)) } } })

  const convertToWav = async (ab: AudioBuffer) => {
    const nc = ab.numberOfChannels, len = ab.length, sr = ab.sampleRate
    const b = new ArrayBuffer(44 + len * nc * 2), v = new DataView(b)
    const ws = (o: number, s: string) => s.split('').forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)))
    ws(0, 'RIFF'); v.setUint32(4, 36 + len * nc * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, nc, true); v.setUint32(24, sr, true); v.setUint32(28, sr * nc * 2, true); v.setUint16(32, nc * 2, true); v.setUint16(34, 16, true); ws(36, 'data'); v.setUint32(40, len * nc * 2, true)
    const cd: Float32Array[] = []; for (let i = 0; i < nc; i++) cd.push(ab.getChannelData(i))
    let off = 44; for (let i = 0; i < len; i++) for (let ch = 0; ch < nc; ch++) { const s = Math.max(-1, Math.min(1, cd[ch][i])); v.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7FFF, true); off += 2 }
    return new Blob([b], { type: 'audio/wav' })
  }

  const handleConvert = async () => {
    if (!file || !audioUrl) return
    setIsProcessing(true); setError('')
    try {
      const ac = new AudioContext()
      const r = await fetch(audioUrl)
      const ab = await r.arrayBuffer()
      const buf = await ac.decodeAudioData(ab)
      let rb = buf
      if (sampleRate !== buf.sampleRate) {
        const oc = new OfflineAudioContext(buf.numberOfChannels, Math.floor(buf.duration * sampleRate), sampleRate)
        const s = oc.createBufferSource(); s.buffer = buf; s.connect(oc.destination); s.start(); rb = await oc.startRendering()
      }
      const wb = await convertToWav(rb)
      setAudioUrl(URL.createObjectURL(wb))
    } catch (e) { setError('转换失败: ' + (e as Error).message) }
    finally { setIsProcessing(false) }
  }

  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto w-full space-y-6">
        <h2 className="text-3xl font-bold gradient-text">音频格式转换</h2>
        <div {...getRootProps()} className="breathing-border rounded-2xl">
          <input {...getInputProps()} />
          <div className="glass-card p-8 text-center cursor-pointer"><Upload className="mx-auto mb-4 text-cyan-400" size={48} /><p className="text-gray-400">上传音频或视频文件</p></div>
        </div>
        {file && <div className="glass-card p-6 space-y-4"><div className="flex justify-between"><span className="text-gray-300">{file.name}</span><button onClick={() => { setFile(null); setAudioUrl(null) }}><X size={18} /></button></div>{audioUrl && <audio src={audioUrl} className="w-full" controls />}<div className="flex gap-2">{[22050, 44100, 48000, 96000].map(r => <button key={r} onClick={() => setSampleRate(r)} className={`px-4 py-2 rounded-lg ${sampleRate === r ? 'bg-cyan-600' : 'bg-white/10'}`}>{r / 1000}kHz</button>)}</div>{error && <div className="text-red-400">{error}</div>}<div className="flex gap-3"><button onClick={handleConvert} disabled={isProcessing} className="flex-1 bg-gradient-to-r from-cyan-600 to-purple-600 text-white py-3 rounded-lg">{isProcessing ? '处理中...' : '转换为WAV'}</button>{audioUrl && <button onClick={() => { const l = document.createElement('a'); l.href = audioUrl; l.download = 'converted.wav'; l.click() }} className="px-6 bg-green-600 text-white py-3 rounded-lg flex items-center gap-2"><Download size={18} /></button>}</div></div>}
      </motion.div>
    </div>
  )
}

function PasswordGenerator({ onBack }: { onBack: () => void }) {
  const [pwd, setPwd] = useState('')
  const [len, setLen] = useState(16)
  const [up, setUp] = useState(true)
  const [low, setLow] = useState(true)
  const [num, setNum] = useState(true)
  const [sym, setSym] = useState(true)
  const [copied, setCopied] = useState(false)

  const gen = () => {
    let c = ''; if (up) c += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; if (low) c += 'abcdefghijklmnopqrstuvwxyz'; if (num) c += '0123456789'; if (sym) c += '!@#$%^&*()_+-=[]{}|;:,.<>?'; if (!c) c = 'abcdefghijklmnopqrstuvwxyz'
    let r = ''; const a = new Uint32Array(len); crypto.getRandomValues(a); for (let i = 0; i < len; i++) r += c[a[i] % c.length]; setPwd(r)
  }

  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto w-full space-y-6">
        <h2 className="text-3xl font-bold gradient-text">密码生成器</h2>
        <div className="glass-card p-6 space-y-6">
          <div className="flex gap-4"><input value={pwd} readOnly placeholder="点击生成" className="flex-1 bg-black/30 border border-white/10 rounded-lg p-4 font-mono text-lg text-purple-400" /><button onClick={gen} className="bg-purple-600 p-4 rounded-lg"><RefreshCw size={24} /></button><button onClick={() => { navigator.clipboard.writeText(pwd); setCopied(true); setTimeout(() => setCopied(false), 2000) }} disabled={!pwd} className="bg-green-600 p-4 rounded-lg disabled:opacity-50">{copied ? <Check size={24} /> : <Copy size={24} />}</button></div>
          <div><label className="text-gray-400 text-sm">长度: {len}</label><input type="range" min="6" max="64" value={len} onChange={(e) => setLen(Number(e.target.value))} className="w-full accent-purple-500" /></div>
          <div className="grid grid-cols-2 gap-3">{[{ l: '大写字母', s: up, c: setUp }, { l: '小写字母', s: low, c: setLow }, { l: '数字', s: num, c: setNum }, { l: '特殊符号', s: sym, c: setSym }].map(x => <label key={x.l} className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={x.s} onChange={(e) => x.c(e.target.checked)} className="w-5 h-5 accent-purple-500" /><span className="text-gray-300">{x.l}</span></label>)}</div>
        </div>
      </motion.div>
    </div>
  )
}

function FlowchartEditor({ onBack }: { onBack: () => void }) {
  const [code, setCode] = useState(`graph TD\n    A[开始] --> B{判断}\n    B -->|是| C[处理1]\n    B -->|否| D[处理2]\n    C --> E[结束]\n    D --> E`)
  const [svg, setSvg] = useState('')
  const [error, setError] = useState('')

  const render = async () => {
    try {
      mermaid.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'loose' })
      const id = `mermaid-${Date.now()}`
      const r = await mermaid.render(id, code) as unknown as { svg: string } | string
      setSvg(typeof r === 'string' ? r : r.svg); setError('')
    } catch { setError('语法错误'); setSvg('') }
  }

  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="h-full flex flex-col space-y-6">
        <h2 className="text-3xl font-bold gradient-text">流程图绘制</h2>
        <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
          <div className="space-y-2"><div className="flex justify-between"><label className="text-gray-400">Mermaid代码</label><button onClick={() => setCode('')} className="text-xs text-gray-500 hover:text-white">清空</button></div><textarea value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-full bg-black/30 border border-white/10 rounded-lg p-4 font-mono text-sm text-gray-300 resize-none" /></div>
          <div className="space-y-2"><div className="flex justify-between"><label className="text-gray-400">预览</label><button onClick={render} className="text-xs bg-purple-600 px-3 py-1 rounded">渲染</button></div><div className="h-full bg-black/30 border border-white/10 rounded-lg p-4 overflow-auto flex items-center justify-center">{error ? <div className="text-red-400">{error}</div> : svg ? <div dangerouslySetInnerHTML={{ __html: svg }} /> : <div className="text-gray-500">点击渲染</div>}</div></div>
        </div>
        <div className="flex gap-3"><button onClick={render} className="flex-1 bg-purple-600 text-white py-3 rounded-lg">渲染</button>{svg && <><button onClick={() => { const b = new Blob([svg], { type: 'image/svg+xml' }); const u = URL.createObjectURL(b); const l = document.createElement('a'); l.href = u; l.download = 'flowchart.svg'; l.click() }} className="flex-1 bg-cyan-600 text-white py-3 rounded-lg">SVG</button><button onClick={() => { const c = document.createElement('canvas'); const ctx = c.getContext('2d'); const i = new window.Image(); const b = new Blob([svg], { type: 'image/svg+xml' }); const u = URL.createObjectURL(b); i.onload = () => { c.width = i.width * 2; c.height = i.height * 2; ctx?.scale(2, 2); ctx?.drawImage(i, 0, 0); const p = c.toDataURL('image/png'); const l = document.createElement('a'); l.href = p; l.download = 'flowchart.png'; l.click(); URL.revokeObjectURL(u) }; i.src = u }} className="flex-1 bg-green-600 text-white py-3 rounded-lg">PNG</button></>}</div>
      </motion.div>
    </div>
  )
}

function JsonFormatter({ onBack }: { onBack: () => void }) {
  const [inp, setInp] = useState('')
  const [out, setOut] = useState('')
  const [err, setErr] = useState('')
  const fmt = () => { try { setOut(JSON.stringify(JSON.parse(inp), null, 2)); setErr('') } catch { setErr('无效JSON'); setOut('') } }
  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="h-full flex flex-col space-y-6">
        <h2 className="text-3xl font-bold gradient-text">JSON格式化</h2>
        <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
          <textarea value={inp} onChange={(e) => setInp(e.target.value)} placeholder='{"key":"value"}' className="w-full h-full bg-black/30 border border-white/10 rounded-lg p-4 font-mono text-sm text-gray-300 resize-none" />
          <div className="w-full h-full bg-black/30 border border-white/10 rounded-lg p-4 font-mono text-sm text-green-400 overflow-auto">{err || out || '结果'}</div>
        </div>
        <div className="flex gap-3"><button onClick={fmt} className="flex-1 bg-purple-600 text-white py-3 rounded-lg">格式化</button><button onClick={() => { setInp(''); setOut(''); setErr('') }} className="px-6 bg-white/10 text-white py-3 rounded-lg">清空</button></div>
      </motion.div>
    </div>
  )
}

function JwtDecoder({ onBack }: { onBack: () => void }) {
  const [t, setT] = useState('')
  const [d, setD] = useState<{ header: unknown; payload: unknown } | null>(null)
  const decode = () => { try { const p = t.split('.'); if (p.length !== 3) throw new Error(); const db = (s: string): unknown => JSON.parse(atob(s.replace(/-/g, '+').replace(/_/g, '/'))); setD({ header: db(p[0]), payload: db(p[1]) }) } catch { setD(null) } }
  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto w-full space-y-6">
        <h2 className="text-3xl font-bold gradient-text">JWT解码</h2>
        <textarea value={t} onChange={(e) => setT(e.target.value)} placeholder="粘贴JWT..." className="w-full h-32 bg-black/30 border border-white/10 rounded-lg p-4 font-mono text-sm text-gray-300 resize-none" />
        <button onClick={decode} className="bg-purple-600 text-white px-6 py-3 rounded-lg">解码</button>
        {d && <div className="grid grid-cols-2 gap-4"><div className="glass-card p-4"><h3 className="text-purple-400 mb-2">Header</h3><pre className="text-sm text-gray-300">{JSON.stringify(d.header, null, 2)}</pre></div><div className="glass-card p-4"><h3 className="text-cyan-400 mb-2">Payload</h3><pre className="text-sm text-gray-300">{JSON.stringify(d.payload, null, 2)}</pre></div></div>}
      </motion.div>
    </div>
  )
}

function CronGenerator({ onBack }: { onBack: () => void }) {
  const [e, setE] = useState('* * * * *')
  const [desc, setDesc] = useState('')
  const cd: Record<string, string> = { '* * * * *': '每分钟', '0 * * * *': '每小时', '0 0 * * *': '每天', '0 0 * * 0': '每周', '0 0 1 * *': '每月', '*/5 * * * *': '每5分钟', '0 9 * * 1-5': '工作日9点' }
  return (
    <div className="h-full flex flex-col p-8 overflow-auto">
      <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white">
        <ArrowLeft size={20} /> 返回
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto w-full space-y-6">
        <h2 className="text-3xl font-bold gradient-text">Cron表达式</h2>
        <div className="glass-card p-6 space-y-4">
          <input value={e} onChange={(e) => setE(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded-lg p-4 font-mono text-xl text-center text-purple-400" />
          <div className="flex flex-wrap gap-2">{Object.keys(cd).map(p => <button key={p} onClick={() => setE(p)} className={`px-3 py-1 rounded-full text-sm ${e === p ? 'bg-purple-600' : 'bg-white/10'}`}>{p}</button>)}</div>
          <button onClick={() => setDesc(cd[e] || '自定义')} className="w-full bg-purple-600 text-white py-3 rounded-lg">生成描述</button>
          {desc && <div className="text-center text-lg text-cyan-400">{desc}</div>}
        </div>
      </motion.div>
    </div>
  )
}

function HomePage({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] p-8 overflow-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-4xl font-bold gradient-text">MushiTools</h1>
        <p className="text-gray-500 mt-2">实用在线工具集</p>
      </motion.div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {features.map((f, i) => (
          <motion.button
            key={f.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelect(f.id)}
            className="glass-card p-6 text-left hover:scale-[1.02] transition-transform group"
          >
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 text-white shadow-lg`}>
              {f.icon}
            </div>
            <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">{f.title}</h3>
            <p className="text-gray-500 text-sm mt-1">{f.desc}</p>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [page, setPage] = useState<string | null>(null)

  const renderPage = () => {
    const onBack = () => setPage(null)
    switch (page) {
      case 'base64': return <Base64Converter onBack={onBack} />
      case 'decode': return <Base64Decoder onBack={onBack} />
      case 'decodeImage': return <Base64ImageDecoder onBack={onBack} />
      case 'convert': return <ImageConverter onBack={onBack} />
      case 'grid': return <GridSplitter onBack={onBack} />
      case 'audio': return <AudioConverter onBack={onBack} />
      case 'password': return <PasswordGenerator onBack={onBack} />
      case 'flowchart': return <FlowchartEditor onBack={onBack} />
      case 'json': return <JsonFormatter onBack={onBack} />
      case 'jwt': return <JwtDecoder onBack={onBack} />
      case 'cron': return <CronGenerator onBack={onBack} />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] relative">
      <AnimatePresence mode="wait">
        {page ? (
          <motion.div key="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {renderPage()}
          </motion.div>
        ) : (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <HomePage onSelect={setPage} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
