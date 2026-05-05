function createControlIcon(paths) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.classList.add('l7-iconfont')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')

  paths.forEach((d) => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path.setAttribute('d', d)
    path.setAttribute('fill', 'none')
    path.setAttribute('stroke', 'currentColor')
    path.setAttribute('stroke-width', '2')
    path.setAttribute('stroke-linecap', 'round')
    path.setAttribute('stroke-linejoin', 'round')
    svg.append(path)
  })

  return svg
}

export const l7ControlIcons = {
  fullscreen: () =>
    createControlIcon([
      'M8 3H5a2 2 0 0 0-2 2v3',
      'M16 3h3a2 2 0 0 1 2 2v3',
      'M8 21H5a2 2 0 0 1-2-2v-3',
      'M16 21h3a2 2 0 0 0 2-2v-3',
    ]),
  exitFullscreen: () =>
    createControlIcon([
      'M9 3v4a2 2 0 0 1-2 2H3',
      'M15 3v4a2 2 0 0 0 2 2h4',
      'M9 21v-4a2 2 0 0 0-2-2H3',
      'M15 21v-4a2 2 0 0 1 2-2h4',
    ]),
  plus: () => createControlIcon(['M12 5v14', 'M5 12h14']),
  minus: () => createControlIcon(['M5 12h14']),
  locate: () =>
    createControlIcon([
      'M12 2v3',
      'M12 19v3',
      'M2 12h3',
      'M19 12h3',
      'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
    ]),
  theme: () =>
    createControlIcon([
      'M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 1.4-3.43 1.2 1.2 0 0 1 .85-2.07H17a4 4 0 0 0 0-8h-1.25a1.2 1.2 0 0 1-.85-2.07A2 2 0 0 0 13.5 3H12Z',
      'M7.5 10.5h.01',
      'M9.5 6.5h.01',
      'M14.5 6.5h.01',
      'M16.5 11h.01',
    ]),
}
