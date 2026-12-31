const $=id=>document.getElementById(id);
const copy={
en:{navDemo:"Demo",navPrompt:"Prompt",navHow:"How to use",eyebrow:"OPEN-SOURCE PHOTO WORKFLOW",hero:"Make your memories <em>pop.</em>",lead:"Give your favorite 4–12 photos a playful 2.5D world: lacquered frames, pop-out subjects, and a personalized collectible at the center.",start:"Create your prompt ↘",repo:"View GitHub project ↗",zero:"No uploads here · No account · No API calls",demoCaption:"Synthetic example photos · actual v0.1 compositor output",promptTitle:"Create your prompt.",promptLead:"Customize the instructions, not the photos. This page assembles text locally; it never calls an AI model.",count:"Number of photos",theme:"Memory theme",year:"Year in review",travel:"Travel diary",city:"City moments",nature:"Into the wild",auto:"Infer from my photos",title:"Center title",palette:"Color palette",macaron:"Warm macaron",clay:"Retro earth tones",dream:"Dreamy lavender",autocolor:"Match source photos",note:"Works as a text template. Choose a model that can read several reference images and generate an image.",ready:"Your ready-to-use prompt",copy:"Copy prompt",download:"Download .txt",howTitle:"Three steps. One memorable image.",step1:"Prepare your photos",desc1:"Pick 4–12 distinct images with a variety of subjects, angles and colors. Keep each one separate.",step2:"Bring your own AI",desc2:"Open your preferred image-generation model with multiple reference-image support. Upload the original photos there, in order, not to PopNine.",step3:"Paste and generate",desc3:"Paste the prompt in the same message, request one image, then verify all photos appear and identities remain recognizable. If necessary, ask for corrections or lower the count to the model's input limit.",important:"A note on model output",limits:"PopNine is a visual workflow, not a guarantee of pixel-perfect preservation. Different models have different image limits, fidelity, privacy policies and costs. Any generation uses your own model account or API. This website neither receives your photos nor charges you.",closing:"Make it your own.",closeDesc:"Explore the workflow, source code, and the original local compositor on GitHub.",copied:"Copied!",fallback:"Select and copy the highlighted text.",photo:"photos"},
zh:{navDemo:"效果展示",navPrompt:"生成提示词",navHow:"使用方法",eyebrow:"开源照片创意工作流",hero:"让你的回忆<br><em>跃出相框。</em>",lead:"将 4–12 张照片组合成一个 2.5D 盲盒海报：立体烤漆相框、突破边界的主体，以及呼应故事的中央潮玩。",start:"生成提示词 ↘",repo:"访问 GitHub 项目 ↗",zero:"本站不上传照片 · 无需账号 · 不调用 API",demoCaption:"独立合成示例照片 · v0.1 排版引擎实测输出",promptTitle:"生成你的提示词。",promptLead:"在这里设置照片数量、主题和配色。网页仅在本地拼接文本，不调用任何大模型。",count:"照片数量",theme:"回忆主题",year:"年度回忆",travel:"旅行日记",city:"城市瞬间",nature:"山野自然",auto:"根据照片自动判断",title:"中央标题",palette:"配色风格",macaron:"奶油马卡龙",clay:"复古大地色",dream:"梦幻淡紫色",autocolor:"从原图提取配色",note:"提示词是文本模板。请使用支持多张参考图输入和图像生成的模型。",ready:"可直接使用的完整提示词",copy:"复制提示词",download:"下载 .txt",howTitle:"三个步骤，完成你的立体回忆。",step1:"准备照片",desc1:"挑选 4–12 张题材、角度和色彩丰富的不同照片，保留独立原图。",step2:"打开自己的大模型",desc2:"选择支持多图参考输入和图片生成的模型，按顺序上传原图到该模型，不要上传到 PopNine。",step3:"粘贴并生成",desc3:"在同一轮对话中粘贴提示词，生成一张海报。检查所有照片是否保留、人物与内容是否准确；必要时要求局部修正，或按模型的输入限制减少照片数量。",important:"关于生成效果",limits:"PopNine 是视觉创意工作流，并不保证模型原像素还原。不同模型的输入张数、生成保真度、隐私条件和费用不同。生成使用你自己的模型账户或 API；本站不接收照片、不收费。",closing:"在 GitHub 探索更多。",closeDesc:"开源工作流、源代码与原有本地合成引擎均保留在项目中。",copied:"已复制！",fallback:"请手动复制选中的文本。",photo:"张照片"},
ja:{navDemo:"作例",navPrompt:"プロンプト",navHow:"使い方",eyebrow:"オープンソース写真ワークフロー",hero:"思い出を、<em>フレームから。</em>",lead:"4〜12枚の写真を、光沢フレーム・飛び出す被写体・物語を表すフィギュアがある2.5Dポスターへ。",start:"プロンプトを作る ↘",repo:"GitHub プロジェクト ↗",zero:"写真のアップロード不要 · アカウント不要 · API呼び出しなし",demoCaption:"合成サンプル写真 · v0.1 レイアウトエンジンの実出力",promptTitle:"プロンプトを作成。",promptLead:"写真枚数やテーマを指定すると、指示文がブラウザー内で組み立てられます。AIモデルへの通信はありません。",count:"写真枚数",theme:"テーマ",year:"一年の思い出",travel:"旅の日記",city:"街の風景",nature:"自然の風景",auto:"写真から推定",title:"中央タイトル",palette:"カラーパレット",macaron:"温かいマカロン色",clay:"レトロなアースカラー",dream:"夢のようなラベンダー",autocolor:"写真に合わせる",note:"複数の参照画像を読み取り、画像を生成できるモデルを選んでください。",ready:"そのまま使えるプロンプト",copy:"コピー",download:".txtを保存",howTitle:"3つのステップで、思い出を一枚に。",step1:"写真を用意",desc1:"被写体、構図、色の異なる写真を4〜12枚選び、個別の元画像を用意します。",step2:"自分のAIを開く",desc2:"複数画像入力と画像生成に対応したモデルに、元画像を順番にアップロードします。PopNineには送信しません。",step3:"貼り付けて生成",desc3:"同じメッセージにプロンプトを貼り付け、画像を1枚生成します。写真の抜けや人物の変化を確認し、必要なら修正するか入力枚数を減らします。",important:"生成結果について",limits:"PopNineは制作のためのワークフローです。元画像の画素が完全に保存される保証はありません。入力枚数や品質、プライバシー、料金はモデルによって異なります。自分のモデルアカウントまたはAPIを使用してください。このサイトは写真を受信せず、課金しません。",closing:"GitHubでもっと見る。",closeDesc:"ワークフロー、ソースコード、従来のローカル合成機能を公開しています。",copied:"コピーしました！",fallback:"選択したテキストを手動でコピーしてください。",photo:"枚"}
};
const langInitial=navigator.language.toLowerCase().startsWith('zh')?'zh':navigator.language.toLowerCase().startsWith('ja')?'ja':'en';
let lang=langInitial;
for(let n=4;n<=12;n++){$('count').add(new Option(String(n),String(n)))}
$('count').value='9';
$('language').value=lang;
const t=key=>copy[lang][key];
function makePrompt(){
 const n=Number($('count').value),theme=t($('theme').value),title=$('title').value.trim(),palette=t($('palette').value==='auto'?'autocolor':$('palette').value);
 if(lang==='zh')return `请把我按顺序上传的 ${n} 张原始照片设计成一张高级的 PopNine 裸眼 2.5D 回忆盲盒海报。主题：${theme}；配色：${palette}；中央标题：${title?JSON.stringify(title):'无文字'}。

1. 逐张识别照片的真实主体、构图、色彩、明暗、细节密度与视觉重量，寻找共同的生活或旅行线索。只使用照片中确实存在的内容，不虚构地点、人物或经历。
2. 所有 ${n} 张照片各出现一次，不遗漏、不重复、不用其他照片代替。以中央潮玩盒为焦点，围绕它采用大小不等的 Bento 模块，而非机械均分九宫格。上方宜安排天空、浅色等轻盈画面，下方以建筑、山体、深色等厚重画面压住版面；结合横竖图比例合理裁切，不能裁掉主体。
3. 原照片是相框内的真实摄影画面，保持人物身份、五官、物体、服饰与场景，不统一卡通化或重新绘制。仅将最适合的主体局部破框，透过前后遮挡、柔和接触阴影、透视与厚度呈现自然的裸眼立体错觉，不拉伸人物、不产生多余肢体。
4. 使用圆角、厚边、质感细腻的马卡龙烤漆相框，统一光源、材质与影子，暖奶油色干净背景，适量留白。色彩应呼应原图而不压过内容，排版具有设计收藏品的精致感。
5. 中央制作一只原创高品质盲盒潮玩猫，体型可爱、细节丰富，服饰、配件和小道具至少呼应照片中两个可辨认的真实主题元素。中央比周边照片大，允许局部跨出盒边，但是不能盖住照片的重要内容。标题按要求准确呈现，避免其他文字、品牌标志与水印。
6. 输出且只输出一张清晰的竖版 3:4 海报，尽可能高分辨率。生成前检查照片数量与版面，生成后检查人物和场景保真、中心与周边层次，以及是否有遗漏、重复、畸形或遮挡。不要输出文字说明。若无法准确处理全部照片，先告知输入限制，不要擅自删除。`;
 if(lang==='ja')return `順番に添付した${n}枚の元写真から、上質なPopNine 2.5D飛び出しコラージュポスターを1枚作成してください。テーマ：${theme}。配色：${palette}。中央タイトル：${title?JSON.stringify(title):'文字なし'}。

1. 各写真の実際の被写体、色、明暗、構図、情報密度、視覚的な重さを分析し、共通の思い出のモチーフを見つける。実在しない人物や場所、出来事を作らない。
2. ${n}枚すべてを1回ずつ使用し、重複・省略・置換しない。中央に大きなフィギュアを置き、周囲を大小のBentoフレームで構成する。空や明るい写真は上、建物や暗い写真は下を中心に配置し、縦横比を活かして被写体を切らない。
3. フレームの中は元の写真の写実的な内容を保つ。人物の同一性、顔、衣服、物体、背景を変えず、一部の明確な被写体だけをフレームの外へ自然に飛び出させる。奥行き、重なり、接触影を使い、人体を歪めない。
4. 丸みのある厚い光沢フレーム、統一したライティング、クリーム色の余白を使い、洗練されたコレクションアイテムのように仕上げる。配色は元写真と調和させる。
5. 中央にはオリジナルのかわいい猫フィギュアを置き、服・小物・ポーズで実際の写真のモチーフを最低2つ表現する。写真の重要な部分を隠さず、中央の指定タイトル以外の文字、ブランド、透かしは加えない。
6. 縦3:4の高解像度ポスターを1枚だけ生成する。全写真、顔、場面の忠実性を確認し、省略、重複、歪み、遮蔽を避ける。説明文は出力しない。すべての写真に対応できない場合は、勝手に省略せず入力制限を知らせる。`;
 return `Create one refined PopNine 2.5D pop-out memory collage poster from the ${n} original photos I attached in order. Theme: ${theme}. Palette: ${palette}. Center title: ${title?JSON.stringify(title):'no text'}.

1. Examine each photo's real subject, composition, colors, brightness, density and visual weight. Identify shared motifs from the photographs without inventing places, people, or experiences.
2. Include all ${n} distinct reference photos exactly once; no omissions, repeats, substitutions, or invented photographs. Build an asymmetric modular Bento layout around a larger central collectible box rather than forcing a uniform nine-square grid. Favor airy skies and light scenes toward the top and heavier architecture or dark scenes toward the bottom. Respect portrait/landscape proportions and keep the main subjects intact.
3. Keep each framed photo photographic. Preserve the recognizable identities, faces, clothing, objects and actual scenes. Only lift selected clear foreground subjects slightly beyond a frame using natural perspective, layered occlusion, soft contact shadows and frame thickness. Do not redraw all source photographs, stretch people, or introduce extra limbs.
4. Design thick, rounded, glossy lacquered frames, a clean warm cream background, unified lighting, refined soft shadows and breathing space. Coordinate the palette with the source photos; use color to support the narrative rather than obscure it.
5. Place a premium original collectible cat in the large central box. Its outfit, accessories and playful pose should incorporate at least two recognizable motifs from the actual references. Let it gently break the frame without covering key photo content. Render the requested central title accurately and avoid all unrelated text, branding and watermarks.
6. Deliver exactly one high-resolution vertical 3:4 poster. Before output, verify the photo count, identity and scene fidelity, layer balance, and absence of omissions, duplicates, distortions or excessive occlusion. Do not add written explanations. If the model cannot process all references, disclose its input limit rather than silently dropping photographs.`;
}
function refresh(){ $('promptText').value=makePrompt();$('promptInfo').textContent=$('count').value+' '+t('photo')+' · 3:4';$('status').textContent='';}
function setLanguage(){
 lang=$('language').value;document.documentElement.lang=lang==='zh'?'zh-CN':lang;
 document.querySelectorAll('[data-i]').forEach(el=>{const key=el.dataset.i;if(key==='hero')el.innerHTML=t(key);else el.textContent=t(key)});
 refresh();
}
$('language').addEventListener('change',setLanguage);
for(const id of ['count','theme','title','palette'])$(id).addEventListener('input',refresh);
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('promptText').value);$('status').textContent=t('copied')}catch{$('promptText').focus();$('promptText').select();try{if(document.execCommand('copy')){$('status').textContent=t('copied');return}}catch{}$('status').textContent=t('fallback')}});
$('download').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([$('promptText').value],{type:'text/plain;charset=utf-8'})); const a=document.createElement('a');a.href=url;a.download='popnine-prompt-'+lang+'.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
setLanguage();
