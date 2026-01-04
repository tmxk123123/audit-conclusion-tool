// /lib/services/conclusion.service.ts
import { AuditData } from '@/types';
import { format } from 'date-fns';

export class ConclusionService {
  static generate(auditData: AuditData): string {
    const { clientName, periodEnd, endingBalance, exceptionFound, exceptionDetail, riskLevel, allowanceForDoubtful } = auditData;

    // 1. 格式化日期和金额
   const formattedDate = format(new Date(periodEnd + 'T00:00:00'), 'MMMM dd, yyyy');
    const formattedBalance = endingBalance !== null ? this.formatCurrency(endingBalance) : '[Amount]';
    const formattedAllowance = allowanceForDoubtful !== null && allowanceForDoubtful > 0 ? this.formatCurrency(allowanceForDoubtful) : null;

    // 2. 模板配置
    const templates = {
      intro: {
        low: 'fairly stated',
        moderate: 'with certain observations noted',
        high: 'with significant consideration given to identified exceptions'
      },
      exception: {
        no: 'No material exceptions were noted from the procedures performed.',
        yes: `The following exceptions were identified: ${exceptionDetail}. The results of our testing are otherwise consistent with our understanding of the entity's credit and collection processes.`
      },
      closing: {
        yes: 'these exceptions were considered',
        no: 'no further audit procedures were considered necessary'
      }
    };

    // 3. 构建结论段落
    let conclusion = `Based on the audit procedures performed on accounts receivable for **${clientName || '[Client Name]'}** as of **${formattedDate}**, `;
    conclusion += `we have obtained sufficient appropriate audit evidence to conclude that the accounts receivable balance of **${formattedBalance}** is ${templates.intro[riskLevel]}, `;
    conclusion += `in all material respects, in accordance with the applicable financial reporting framework.\n\n`;

    conclusion += `**${templates.exception[exceptionFound]}**\n\n`;

    if (formattedAllowance) {
      conclusion += `An allowance for doubtful accounts of **${formattedAllowance}** has been established and is considered appropriate.\n\n`;
    }

    const closingKey = exceptionFound === 'yes' && exceptionDetail ? 'yes' : 'no';
    conclusion += `Accordingly, **${templates.closing[closingKey]}** with respect to this audit objective.`;

    return conclusion;
  }

  private static formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }
}