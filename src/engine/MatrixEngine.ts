import { create, all } from 'mathjs';

const math = create(all);

export class MatrixEngine {
  determinant(data: number[][]): number {
    return math.det(data) as number;
  }

  inverse(data: number[][]): number[][] {
    const result = math.inv(data);
    return result as number[][];
  }

  multiply(a: number[][], b: number[][]): number[][] {
    const result = math.multiply(a, b);
    return result as number[][];
  }

  transpose(data: number[][]): number[][] {
    const result = math.transpose(data);
    return result as number[][];
  }

  rref(data: number[][]): number[][] {
    // Row reduce via Gauss-Jordan
    const m = data.map(row => [...row]);
    const rows = m.length;
    const cols = m[0].length;
    let lead = 0;

    for (let r = 0; r < rows; r++) {
      if (lead >= cols) return m;

      let i = r;
      while (Math.abs(m[i][lead]) < 1e-10) {
        i++;
        if (i === rows) {
          i = r;
          lead++;
          if (lead === cols) return m;
        }
      }

      [m[i], m[r]] = [m[r], m[i]];

      const lv = m[r][lead];
      m[r] = m[r].map(v => v / lv);

      for (let j = 0; j < rows; j++) {
        if (j !== r) {
          const factor = m[j][lead];
          m[j] = m[j].map((v, k) => v - factor * m[r][k]);
        }
      }
      lead++;
    }

    return m;
  }

  eigenvalues(data: number[][]): { values: number[] } {
    const result = math.eigs(data);
    const vals = (result as { values: number[] }).values;
    return { values: Array.isArray(vals) ? vals : [vals] };
  }

  format(data: number[][]): string {
    return `[${data.map(row => `[${row.join(',')}]`).join(',')}]`;
  }
}
