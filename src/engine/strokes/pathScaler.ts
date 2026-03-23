import type { FontMetrics } from '../types';

// Scale a single path command value
function scaleValue(value: number, scale: number): number {
  return value * scale;
}

// Parse and scale an SVG path string
export function scalePath(
  path: string,
  scale: number,
  offsetX: number = 0,
  offsetY: number = 0
): string {
  // Regex to match path commands and their numeric arguments
  const commandRegex = /([MmLlHhVvCcSsQqTtAaZz])([^MmLlHhVvCcSsQqTtAaZz]*)/g;
  let scaledPath = '';
  let match;

  while ((match = commandRegex.exec(path)) !== null) {
    const command = match[1];
    const args = match[2].trim();

    if (command === 'Z' || command === 'z') {
      scaledPath += command;
      continue;
    }

    // Parse numeric arguments
    const numbers = args.match(/-?\d*\.?\d+/g)?.map(Number) || [];
    const scaledNumbers: number[] = [];

    // Scale numbers based on command type
    switch (command) {
      case 'M': // Move to (absolute)
      case 'L': // Line to (absolute)
      case 'T': // Smooth quadratic curve (absolute)
        for (let i = 0; i < numbers.length; i += 2) {
          scaledNumbers.push(scaleValue(numbers[i], scale) + offsetX);
          scaledNumbers.push(scaleValue(numbers[i + 1], scale) + offsetY);
        }
        break;

      case 'm': // Move to (relative)
      case 'l': // Line to (relative)
      case 't': // Smooth quadratic curve (relative)
        for (let i = 0; i < numbers.length; i += 2) {
          scaledNumbers.push(scaleValue(numbers[i], scale));
          scaledNumbers.push(scaleValue(numbers[i + 1], scale));
        }
        break;

      case 'H': // Horizontal line (absolute)
        for (const num of numbers) {
          scaledNumbers.push(scaleValue(num, scale) + offsetX);
        }
        break;

      case 'h': // Horizontal line (relative)
        for (const num of numbers) {
          scaledNumbers.push(scaleValue(num, scale));
        }
        break;

      case 'V': // Vertical line (absolute)
        for (const num of numbers) {
          scaledNumbers.push(scaleValue(num, scale) + offsetY);
        }
        break;

      case 'v': // Vertical line (relative)
        for (const num of numbers) {
          scaledNumbers.push(scaleValue(num, scale));
        }
        break;

      case 'C': // Cubic Bezier (absolute)
        for (let i = 0; i < numbers.length; i += 6) {
          scaledNumbers.push(scaleValue(numbers[i], scale) + offsetX);
          scaledNumbers.push(scaleValue(numbers[i + 1], scale) + offsetY);
          scaledNumbers.push(scaleValue(numbers[i + 2], scale) + offsetX);
          scaledNumbers.push(scaleValue(numbers[i + 3], scale) + offsetY);
          scaledNumbers.push(scaleValue(numbers[i + 4], scale) + offsetX);
          scaledNumbers.push(scaleValue(numbers[i + 5], scale) + offsetY);
        }
        break;

      case 'c': // Cubic Bezier (relative)
        for (let i = 0; i < numbers.length; i += 6) {
          scaledNumbers.push(scaleValue(numbers[i], scale));
          scaledNumbers.push(scaleValue(numbers[i + 1], scale));
          scaledNumbers.push(scaleValue(numbers[i + 2], scale));
          scaledNumbers.push(scaleValue(numbers[i + 3], scale));
          scaledNumbers.push(scaleValue(numbers[i + 4], scale));
          scaledNumbers.push(scaleValue(numbers[i + 5], scale));
        }
        break;

      case 'S': // Smooth cubic Bezier (absolute)
      case 'Q': // Quadratic Bezier (absolute)
        for (let i = 0; i < numbers.length; i += 4) {
          scaledNumbers.push(scaleValue(numbers[i], scale) + offsetX);
          scaledNumbers.push(scaleValue(numbers[i + 1], scale) + offsetY);
          scaledNumbers.push(scaleValue(numbers[i + 2], scale) + offsetX);
          scaledNumbers.push(scaleValue(numbers[i + 3], scale) + offsetY);
        }
        break;

      case 's': // Smooth cubic Bezier (relative)
      case 'q': // Quadratic Bezier (relative)
        for (let i = 0; i < numbers.length; i += 4) {
          scaledNumbers.push(scaleValue(numbers[i], scale));
          scaledNumbers.push(scaleValue(numbers[i + 1], scale));
          scaledNumbers.push(scaleValue(numbers[i + 2], scale));
          scaledNumbers.push(scaleValue(numbers[i + 3], scale));
        }
        break;

      case 'A': // Arc (absolute)
        for (let i = 0; i < numbers.length; i += 7) {
          scaledNumbers.push(scaleValue(numbers[i], scale)); // rx
          scaledNumbers.push(scaleValue(numbers[i + 1], scale)); // ry
          scaledNumbers.push(numbers[i + 2]); // x-rotation (no scale)
          scaledNumbers.push(numbers[i + 3]); // large-arc-flag (no scale)
          scaledNumbers.push(numbers[i + 4]); // sweep-flag (no scale)
          scaledNumbers.push(scaleValue(numbers[i + 5], scale) + offsetX);
          scaledNumbers.push(scaleValue(numbers[i + 6], scale) + offsetY);
        }
        break;

      case 'a': // Arc (relative)
        for (let i = 0; i < numbers.length; i += 7) {
          scaledNumbers.push(scaleValue(numbers[i], scale)); // rx
          scaledNumbers.push(scaleValue(numbers[i + 1], scale)); // ry
          scaledNumbers.push(numbers[i + 2]); // x-rotation (no scale)
          scaledNumbers.push(numbers[i + 3]); // large-arc-flag (no scale)
          scaledNumbers.push(numbers[i + 4]); // sweep-flag (no scale)
          scaledNumbers.push(scaleValue(numbers[i + 5], scale));
          scaledNumbers.push(scaleValue(numbers[i + 6], scale));
        }
        break;

      default:
        // Unknown command, copy as-is
        scaledPath += command + args;
        continue;
    }

    scaledPath += command + scaledNumbers.join(' ');
  }

  return scaledPath;
}

// Calculate scale factor from font metrics
export function calculateScale(
  fontMetrics: FontMetrics,
  targetFontSize: number
): number {
  return targetFontSize / fontMetrics.unitsPerEm;
}

// Scale multiple paths
export function scalePaths(
  paths: string[],
  scale: number,
  offsetX: number = 0,
  offsetY: number = 0
): string[] {
  return paths.map(path => scalePath(path, scale, offsetX, offsetY));
}

// Create transform string for positioning
export function createTransform(
  x: number,
  y: number,
  scale: number = 1,
  rotation: number = 0
): string {
  let transform = `translate(${x}, ${y})`;

  if (scale !== 1) {
    transform += ` scale(${scale})`;
  }

  if (rotation !== 0) {
    transform += ` rotate(${rotation})`;
  }

  return transform;
}
