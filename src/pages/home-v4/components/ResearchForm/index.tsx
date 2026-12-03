import { useRef, useState } from "react";
import styles from "./index.module.less";

interface AttachmentItem {
  id: number;
  name: string;
  file: File;
}

interface ResearchFormProps {
  onNotify?: (title: string, body: string) => void;
}

const RESEARCH_TYPES = ["警综案件", "110警情", "线索核查", "其他", "小案快破"];
const REQUEST_OPTIONS = [
  "身份信息",
  "手机号码",
  "实时位置",
  "外卖记录",
  "银行卡流水",
  "支付宝微信流水",
  "其他"
];

let attachmentId = 1;

function ResearchForm({ onNotify }: ResearchFormProps) {
  const [type, setType] = useState(RESEARCH_TYPES[0]);

  const [taskName, setTaskName] = useState("");
  const [contact, setContact] = useState("");
  const [phone, setPhone] = useState("");
  const [requests, setRequests] = useState<string[]>([]);
  const [clueInput, setClueInput] = useState("");
  const [clues, setClues] = useState<string[]>([]);
  const [evidenceFiles, setEvidenceFiles] = useState<AttachmentItem[]>([]);
  const [demandFiles, setDemandFiles] = useState<AttachmentItem[]>([]);
  const [evidenceHasText, setEvidenceHasText] = useState(false);
  const [demandHasText, setDemandHasText] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const evidenceRef = useRef<HTMLDivElement | null>(null);
  const demandRef = useRef<HTMLDivElement | null>(null);
  const evidenceFileRef = useRef<HTMLInputElement | null>(null);
  const demandFileRef = useRef<HTMLInputElement | null>(null);

  const today = new Date();
  const pad2 = (n: number) => String(n).padStart(2, "0");
  const todayStr = `${today.getFullYear()}${pad2(today.getMonth() + 1)}${pad2(today.getDate())}`;

  const canSubmit =
    !!taskName.trim() &&
    !!contact.trim() &&
    !!phone.trim() &&
    requests.length > 0 &&
    evidenceHasText &&
    demandHasText;

  function syncRichText(
    ref: { current: HTMLDivElement | null },
    setter: (v: boolean) => void
  ) {
    const el = ref.current;
    setter(!!el && (!!el.innerText.trim() || !!el.querySelector("img")));
  }

  function execCmd(
    cmd: string,
    ref: { current: HTMLDivElement | null },
    setter: (v: boolean) => void
  ) {
    ref.current?.focus();
    document.execCommand(cmd);
    syncRichText(ref, setter);
  }

  function toggleRequest(opt: string) {
    setRequests(prev =>
      prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]
    );
  }

  function addClue() {
    const parts = clueInput
      .split(/[,，]/)
      .map(s => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    setClues(prev => {
      const next = [...prev];
      parts.forEach(p => {
        if (!next.includes(p)) next.push(p);
      });
      return next;
    });
    setClueInput("");
  }

  function removeClue(v: string) {
    setClues(prev => prev.filter(c => c !== v));
  }

  function handleFiles(kind: "evidence" | "demand", files: FileList | null) {
    if (!files || files.length === 0) return;
    Array.from(files).forEach(file => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => {
          const ref = kind === "evidence" ? evidenceRef : demandRef;
          ref.current?.focus();
          document.execCommand(
            "insertHTML",
            false,
            `<img src="${reader.result}" alt="${file.name}" style="max-width:100%;border-radius:4px;margin:6px 0;display:block;" />`
          );
          syncRichText(ref, kind === "evidence" ? setEvidenceHasText : setDemandHasText);
        };
        reader.readAsDataURL(file);
        return;
      }
      const item = { id: attachmentId++, name: file.name, file };
      if (kind === "evidence") setEvidenceFiles(prev => [...prev, item]);
      else setDemandFiles(prev => [...prev, item]);
    });
  }

  function previewAttachment(item: AttachmentItem) {
    window.open(URL.createObjectURL(item.file), "_blank");
  }

  function removeAttachment(kind: "evidence" | "demand", id: number) {
    if (kind === "evidence") setEvidenceFiles(prev => prev.filter(f => f.id !== id));
    else setDemandFiles(prev => prev.filter(f => f.id !== id));
  }

  function resetForm() {
    setType(RESEARCH_TYPES[0]);

    setTaskName("");
    setContact("");
    setPhone("");
    setRequests([]);
    setClues([]);
    setClueInput("");
    setEvidenceFiles([]);
    setDemandFiles([]);
    if (evidenceRef.current) evidenceRef.current.innerHTML = "";
    if (demandRef.current) demandRef.current.innerHTML = "";
    setEvidenceHasText(false);
    setDemandHasText(false);
  }

  function submit() {
    if (!canSubmit) return;
    onNotify?.(
      "发起研判",
      `研判任务「${todayStr} ${taskName.trim()}」（${type}）已提交，请求内容：${requests.join("、")}。`
    );
    setSubmitted(true);
    resetForm();
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <div className={styles.form}>
      <div className={styles.formBody}>
      {submitted && (
        <div className={styles.successTip}>研判任务已提交，可在通知中心查看回执。</div>
      )}
      <div className={styles.field}>
        <label className={styles.fieldLabel}>
          研判类型<i className={styles.required}>*</i>
        </label>
        <div className={styles.pillRow}>
          {RESEARCH_TYPES.map(t => (
            <button
              key={t}
              className={`${styles.pill} ${type === t ? styles.pillActive : ""}`}
              onClick={() => setType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.field}>
        <label className={styles.fieldLabel}>
          任务名称<i className={styles.required}>*</i>
        </label>
        <div className={styles.taskRow}>
          <input
            className={`${styles.input} ${styles.inputDate}`}
            type="text"
            value={todayStr}
            readOnly
          />
          <input
            className={styles.input}
            type="text"
            value={taskName}
            placeholder="请输入任务名称"
            onChange={e => setTaskName(e.target.value)}
          />
        </div>
      </div>
      <div className={styles.field}>
        <label className={styles.fieldLabel}>
          联系人<i className={styles.required}>*</i>
        </label>
        <input
          className={styles.input}
          type="text"
          value={contact}
          placeholder="请填写联系人姓名"
          onChange={e => setContact(e.target.value)}
        />
      </div>
      <div className={styles.field}>
        <label className={styles.fieldLabel}>
          联系电话<i className={styles.required}>*</i>
        </label>
        <input
          className={styles.input}
          type="tel"
          value={phone}
          placeholder="请填写联系电话"
          onChange={e => setPhone(e.target.value)}
        />
      </div>
      <div className={styles.field}>
        <label className={styles.fieldLabel}>
          请求内容<i className={styles.required}>*</i>
        </label>
        <div className={styles.pillRow}>
          {REQUEST_OPTIONS.map(opt => (
            <button
              key={opt}
              className={`${styles.pill} ${requests.includes(opt) ? styles.pillActive : ""}`}
              onClick={() => toggleRequest(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.field}>
        <label className={styles.fieldLabel}>
          研判线索（身份证号 / 手机号，逗号分隔可批量，选填）
        </label>
        <div className={styles.clueRow}>
          <input
            className={styles.input}
            type="text"
            value={clueInput}
            placeholder="多个用逗号分隔，回车或点添加"
            onChange={e => setClueInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") {
                e.preventDefault();
                addClue();
              }
            }}
          />
          <button className={styles.addBtn} onClick={addClue}>
            添加
          </button>
        </div>
        {clues.length > 0 && (
          <div className={styles.chipRow}>
            {clues.map(c => (
              <span key={c} className={styles.chip}>
                {c}
                <i onClick={() => removeClue(c)}>×</i>
              </span>
            ))}
          </div>
        )}
      </div>
      <div className={styles.field}>
        <label className={styles.fieldLabel}>
          研判凭证<i className={styles.required}>*</i>
        </label>
        <div className={styles.richWrap}>
          <div className={styles.richBar}>
            <button
              className={styles.richBtn}
              onClick={() => execCmd("bold", evidenceRef, setEvidenceHasText)}
            >
              B
            </button>
            <button
              className={styles.richBtn}
              onClick={() => execCmd("italic", evidenceRef, setEvidenceHasText)}
            >
              I
            </button>
            <button
              className={styles.richBtn}
              onClick={() => execCmd("underline", evidenceRef, setEvidenceHasText)}
            >
              U
            </button>
            <span className={styles.richSep} />
            <label className={styles.attachBtn}>
              上传附件（图片 / PDF）
              <input
                hidden
                multiple
                type="file"
                accept="image/*,application/pdf"
                ref={evidenceFileRef}
                onChange={e => {
                  handleFiles("evidence", e.target.files);
                  if (evidenceFileRef.current) evidenceFileRef.current.value = "";
                }}
              />
            </label>
          </div>
          <div
            className={styles.richArea}
            contentEditable
            suppressContentEditableWarning
            ref={evidenceRef}
            data-placeholder="请输入研判凭证内容…"
            onInput={() => syncRichText(evidenceRef, setEvidenceHasText)}
          />
          {evidenceFiles.length > 0 && (
            <div className={styles.attachRow}>
              {evidenceFiles.map(f => (
                <span
                  key={f.id}
                  className={styles.chip}
                  title="点击预览"
                  onClick={() => previewAttachment(f)}
                >
                  {f.name}
                  <i onClick={() => removeAttachment("evidence", f.id)}>×</i>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className={styles.field}>
        <label className={styles.fieldLabel}>
          研判需求<i className={styles.required}>*</i>
        </label>
        <div className={styles.richWrap}>
          <div className={styles.richBar}>
            <button
              className={styles.richBtn}
              onClick={() => execCmd("bold", demandRef, setDemandHasText)}
            >
              B
            </button>
            <button
              className={styles.richBtn}
              onClick={() => execCmd("italic", demandRef, setDemandHasText)}
            >
              I
            </button>
            <button
              className={styles.richBtn}
              onClick={() => execCmd("underline", demandRef, setDemandHasText)}
            >
              U
            </button>
            <span className={styles.richSep} />
            <label className={styles.attachBtn}>
              上传附件（图片 / PDF）
              <input
                hidden
                multiple
                type="file"
                accept="image/*,application/pdf"
                ref={demandFileRef}
                onChange={e => {
                  handleFiles("demand", e.target.files);
                  if (demandFileRef.current) demandFileRef.current.value = "";
                }}
              />
            </label>
          </div>
          <div
            className={styles.richArea}
            contentEditable
            suppressContentEditableWarning
            ref={demandRef}
            data-placeholder="请输入研判需求内容…"
            onInput={() => syncRichText(demandRef, setDemandHasText)}
          />
          {demandFiles.length > 0 && (
            <div className={styles.attachRow}>
              {demandFiles.map(f => (
                <span
                  key={f.id}
                  className={styles.chip}
                  title="点击预览"
                  onClick={() => previewAttachment(f)}
                >
                  {f.name}
                  <i onClick={() => removeAttachment("demand", f.id)}>×</i>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      </div>
      <div className={styles.formFooter}>
        <button className={styles.submitBtn} disabled={!canSubmit} onClick={submit}>
          提交研判任务
        </button>
      </div>
    </div>
  );
}

export default ResearchForm