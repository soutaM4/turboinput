(function(Scratch) {
  'use strict';

  class CustomInputModal {
    constructor() {
      this.inputElement = null;
      this.inputValue = "";
      this.isShowing = false;
      
      // 保存するパラメータ
      this.params = {
        x: 0, y: 0, w: 250, h: 45, r: 10,
        bg: '#ffffff', text: '#000000', border: '#4C97FF',
        val: '', ph: '検索...'
      };

      // リサイズ時に位置を再計算するイベントリスナー
      window.addEventListener('resize', () => this.reposition());
      // 全画面切り替え時（念のため）
      document.addEventListener('fullscreenchange', () => {
        setTimeout(() => this.reposition(), 100);
      });
    }

    getInfo() {
      return {
        id: 'customInputModalV3',
        name: 'カスタム入力モーダル Pro',
        color1: '#4C97FF',
        blocks: [
          {
            opcode: 'setBasic',
            blockType: Scratch.BlockType.COMMAND,
            text: '位置・サイズ設定 x:[X] y:[Y] 幅:[W] 高:[H] 角の丸み:[R]',
            arguments: {
              X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              W: { type: Scratch.ArgumentType.NUMBER, defaultValue: 250 },
              H: { type: Scratch.ArgumentType.NUMBER, defaultValue: 45 },
              R: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 }
            }
          },
          {
            opcode: 'setStyle',
            blockType: Scratch.BlockType.COMMAND,
            text: '色設定 背景:[BG] 文字:[TXT] 枠線:[BRD]',
            arguments: {
              BG: { type: Scratch.ArgumentType.COLOR, defaultValue: '#ffffff' },
              TXT: { type: Scratch.ArgumentType.COLOR, defaultValue: '#000000' },
              BRD: { type: Scratch.ArgumentType.COLOR, defaultValue: '#4C97FF' }
            }
          },
          {
            opcode: 'setTextContent',
            blockType: Scratch.BlockType.COMMAND,
            text: 'テキスト設定 初期値:[VAL] ヒント:[PH]',
            arguments: {
              VAL: { type: Scratch.ArgumentType.STRING, defaultValue: '' },
              PH: { type: Scratch.ArgumentType.STRING, defaultValue: '検索...' }
            }
          },
          {
            opcode: 'showModal',
            blockType: Scratch.BlockType.COMMAND,
            text: 'モーダルを表示'
          },
          {
            opcode: 'hideModal',
            blockType: Scratch.BlockType.COMMAND,
            text: 'モーダルを隠す'
          },
          {
            opcode: 'getLastValue',
            blockType: Scratch.BlockType.REPORTER,
            text: '入力されたテキスト'
          }
        ]
      };
    }

    setBasic(args) {
      this.params.x = args.X;
      this.params.y = args.Y;
      this.params.w = args.W;
      this.params.h = args.H;
      this.params.r = args.R;
      this.reposition();
    }

    setStyle(args) {
      this.params.bg = args.BG;
      this.params.text = args.TXT;
      this.params.border = args.BRD;
      this.reposition();
    }

    setTextContent(args) {
      this.params.val = args.VAL;
      this.params.ph = args.PH;
      if (this.inputElement) {
        this.inputElement.placeholder = this.params.ph;
      }
    }

    reposition() {
      if (!this.inputElement) return;

      const canvas = Scratch.renderer.canvas;
      const rect = canvas.getBoundingClientRect();
      
      // Scratchの標準ステージサイズ(480x360)に対する比率を計算
      const scale = rect.width / 480;

      // CSSピクセルでの絶対座標を計算
      const left = rect.left + (this.params.x + 240 - this.params.w / 2) * scale;
      const top = rect.top + (180 - this.params.y - this.params.h / 2) * scale;

      const el = this.inputElement;
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      el.style.width = `${this.params.w * scale}px`;
      el.style.height = `${this.params.h * scale}px`;
      el.style.borderRadius = `${this.params.r * scale}px`;
      el.style.fontSize = `${this.params.h * 0.5 * scale}px`;
      el.style.borderWidth = `${Math.max(1, 2 * scale)}px`;
      el.style.borderColor = this.params.border;
      el.style.backgroundColor = this.params.bg;
      el.style.color = this.params.text;
    }

    showModal() {
      if (this.inputElement) this.hideModal();

      const el = document.createElement('input');
      el.type = 'text';
      el.style.position = 'fixed';
      el.style.zIndex = '2147483647'; // 常に最前面
      el.style.borderStyle = 'solid';
      el.style.padding = '0 12px';
      el.style.boxSizing = 'border-box';
      el.style.outline = 'none';
      el.style.fontFamily = 'sans-serif';
      
      el.value = this.params.val;
      el.placeholder = this.params.ph;

      document.body.appendChild(el);
      el.focus();
      this.inputElement = el;
      this.isShowing = true;

      // 再計算を適用
      this.reposition();

      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          this.inputValue = el.value;
          this.hideModal();
        }
      });
    }

    hideModal() {
      if (this.inputElement) {
        this.inputValue = this.inputElement.value;
        document.body.removeChild(this.inputElement);
        this.inputElement = null;
        this.isShowing = false;
      }
    }

    getLastValue() {
      return this.inputValue;
    }
  }

  Scratch.extensions.register(new CustomInputModal());
})(Scratch);
