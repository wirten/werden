
<section class="section payment-section" id="payment">
  <div class="container">

    <div class="section-heading center">
      <span class="section-label">اطلاعات پرداخت</span>
      <h2>پرداخت هزینه نشست‌ها</h2>
      <p>پرداخت هر نشست باید پیش از آغاز آن انجام شود.</p>
    </div>

    <div class="payment-card reveal">

      <h3>۱. انتخاب خدمت</h3>

      <div class="payment-services">
        <label class="payment-option">
          <input type="radio" name="rex-service"
                 value="flourishing" checked>
          <span>
            <strong>نشست شکوفایی تجاری</strong>
            <b>1,500 USDC</b>
          </span>
        </label>

        <label class="payment-option">
          <input type="radio" name="rex-service"
                 value="planning">
          <span>
            <strong>نشست برنامه‌ریزی تجاری</strong>
            <b>1,000 USDC</b>
          </span>
        </label>

        <label class="payment-option">
          <input type="radio" name="rex-service"
                 value="strategy">
          <span>
            <strong>نشست راهبرد تجاری</strong>
            <b>500 USDC</b>
          </span>
        </label>
      </div>

      <div class="selected-price">
        مبلغ قابل پرداخت:
        <strong id="rex-price">1,500 USDC</strong>
      </div>

      <div class="payment-divider"></div>

      <h3>۲. اطلاعات مشتری</h3>

      <form id="rex-order-form">

        <div class="payment-form-grid">

          <label>
            نام و نام خانوادگی
            <input type="text" name="customerName"
                   required maxlength="150"
                   autocomplete="name"
                   placeholder="نام کامل">
          </label>

          <label>
            ایمیل
            <input type="email" name="customerEmail"
                   required maxlength="254"
                   autocomplete="email"
                   placeholder="name@example.com">
          </label>

          <label>
            کشور
            <input type="text" name="customerCountry"
                   maxlength="100"
                   autocomplete="country-name"
                   placeholder="کشور محل اقامت">
          </label>

          <label>
            نشانی
            <input type="text" name="customerAddress"
                   maxlength="500"
                   autocomplete="street-address"
                   placeholder="نشانی پستی">
          </label>

        </div>

        <button type="submit" class="btn btn-primary"
                id="rex-create-order">
          ایجاد سفارش و ادامه پرداخت
        </button>

      </form>

      <div id="rex-payment-process" hidden>

        <div class="payment-divider"></div>

        <h3>۳. ارسال وجه با Cake Wallet</h3>

        <div class="payment-info">

          <div class="payment-item">
            <span>ارز</span>
            <strong>USDC</strong>
          </div>

          <div class="payment-item">
            <span>شبکه</span>
            <strong>Polygon PoS</strong>
          </div>

          <div class="payment-item">
            <span>مبلغ دقیق</span>
            <strong id="rex-order-amount"></strong>
          </div>

          <div class="payment-item">
            <span>کارمزد شبکه</span>
            <strong>POL بر عهده مشتری</strong>
          </div>

        </div>

        <div class="wallet-label">
          آدرس کیف پول دریافت‌کننده
        </div>

        <div class="wallet-address" id="wallet-address">
          0x27415E5Ac500c6BD9C293a0fE1eb958f061e00Cb
        </div>

        <button type="button" class="copy-button"
                id="rex-copy-wallet">
          کپی آدرس کیف پول
        </button>

        <div class="payment-qr">
          <div id="rex-qrcode"></div>
          <span>QR Code آدرس دریافت USDC</span>
        </div>

        <div class="payment-warning">
          <strong>توجه مهم:</strong>
          <ul>
            <li>فقط از Cake Wallet استفاده کنید.</li>
            <li>شبکه Polygon PoS را انتخاب کنید.</li>
            <li>دارایی انتخاب‌شده باید USDC بومی Polygon باشد.</li>
            <li>موجودی کافی POL برای کارمزد شبکه داشته باشید.</li>
            <li>مبلغ دقیق سفارش را ارسال کنید.</li>
            <li>از ارسال USDC.e یا توکن‌های مشابه خودداری کنید.</li>
          </ul>
        </div>

        <div class="payment-divider"></div>

        <h3>۴. ثبت شناسه تراکنش</h3>

        <label class="tx-label" for="rex-tx-hash">
          شناسه تراکنش (Transaction Hash)
        </label>

        <input type="text" id="rex-tx-hash"
               dir="ltr"
               placeholder="0x..."
               maxlength="66"
               autocomplete="off">

        <button type="button" class="btn btn-primary"
                id="rex-verify-payment">
          بررسی و تأیید پرداخت
        </button>

        <div id="rex-payment-status"
             class="payment-status"
             role="status"
             aria-live="polite"></div>

        <a id="rex-invoice-link"
           class="btn btn-outline"
           href="#"
           target="_blank"
           rel="noopener"
           hidden>
          مشاهده و دریافت فاکتور
        </a>

      </div>

      <div id="rex-payment-error"
           class="payment-error"
           role="alert"
           aria-live="assertive"></div>

    </div>
  </div>
</section>
