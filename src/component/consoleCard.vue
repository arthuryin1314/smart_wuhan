<template>
  <section class="console-card">
    <div class="console-card__title">
      <slot name="title"></slot>
    </div>
    <div class="console-card__content">
      <slot name="content"></slot>
    </div>
  </section>
</template>

<style scoped>
.console-card {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 350px;
  height: 350px;
  flex-shrink: 0;
  padding-top: 47px;
  overflow: clip;
  overflow-clip-margin: 6px;
  color: #d8ecff;
}

.console-card::before,
.console-card::after {
  position: absolute;
  z-index: 3;
  width: 111px;
  height: 35px;
  pointer-events: none;
  content: '';
  background-image: url('@/assets/bcg-image/border.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.console-card::before {
  top: -4px;
  left: -1px;
  transform: rotate(180deg);
}

.console-card::after {
  right: -1px;
  bottom: -4px;
}

.console-card__title {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 4;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 47px;
  padding: 0 46px 7px;
  overflow: hidden;
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
  color: #f3fbff;
  text-align: center;
  background-image: url('@/assets/bcg-image/chart-item.png');
  background-repeat: no-repeat;
  background-position: left top;
  background-size: 100% 47px;
  text-shadow: 0 1px 8px rgba(36, 154, 255, 0.58);
}

.console-card__content {
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  min-height: 0;
  padding: 14px 14px 12px;
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(37, 97, 126, 0.82), rgba(16, 29, 74, 0.92)),
    radial-gradient(circle at 25% 0%, rgba(66, 169, 255, 0.14), transparent 36%);
  border-radius: 8px;
  box-shadow:
    inset 0 1px 0 rgba(116, 210, 255, 0.16),
    inset 0 0 18px rgba(50, 150, 255, 0.14),
    0 12px 22px rgba(0, 9, 35, 0.26);
}
</style>
