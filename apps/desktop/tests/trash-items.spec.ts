import { expect, test, type Page } from '@playwright/test';

// The mock refuses the same plan the executor refuses: a Trash entry cannot be
// sent to the Trash (crates/inodune-clean/src/plan.rs, TRASH_NEEDS_PERMANENT).
async function open(page: Page) {
  await page.addInitScript(() => {
    const candidate = (id: string, category: string, detector: string) => ({
      id,
      title: category === 'Lixeira' ? 'Lixeira' : `Cache ${id}`,
      display_path: `/fixture/${id}`,
      detector_id: detector,
      detector_version: '1',
      scope_id: 'home',
      category,
      project: category === 'Lixeira' ? 'Lixeira' : 'Fixture',
      risk: 'low',
      logical_bytes: 1024 * 1024,
      allocated_bytes_estimate: 1024 * 1024,
      identity: { dev: 1, ino: 1, mtime_unix: 1 },
      coverage_key: `${id}-key`,
      selected_by_default: true,
      reason: 'Fixture',
      impact: 'Fixture',
      rebuild_hint: '',
      preserved: '',
      evidence: [],
      activity: 'mtime',
      supported_action: 'cache_contents',
    });
    const plans: { candidateIds: string[]; action: string }[] = [];
    Object.assign(window, {
      isTauri: true,
      __plans: plans,
      __TAURI_INTERNALS__: {
        invoke: async (
          cmd: string,
          args: { candidateIds: string[]; action: string },
        ) => {
          if (cmd === 'list_scopes') return [];
          if (cmd === 'begin_automatic_scan') return 'job-1';
          if (cmd === 'poll_scan')
            return {
              job_id: 'job-1',
              status: 'done',
              progress: { visited: 2, candidates: 2, stage: 'Concluído' },
              error: null,
              result: {
                scan_id: 'scan-1',
                candidates: [
                  candidate('old.iso', 'Lixeira', 'trash.entry'),
                  candidate('thumbs', 'Sistema', 'thumbnails'),
                ],
                issues: [],
                stats: {
                  visited: 2,
                  skipped: 0,
                  elapsed_ms: 1,
                  skip_reasons: {},
                },
                complete: true,
                cancelled: false,
                volumes: [],
              },
            };
          if (cmd === 'prepare_cleanup') {
            plans.push(args);
            if (
              args.action === 'trash' &&
              args.candidateIds.includes('old.iso')
            )
              throw 'Itens da Lixeira só saem com exclusão permanente; escolha “Exclusão permanente”.';
            return {
              id: 'plan-1',
              hash: 'hash-1',
              snapshot_id: 'scan-1',
              action: args.action,
              expires_in_seconds: 120,
              items: args.candidateIds.map((id) => ({
                candidate_id: id,
                display_path: `/fixture/${id}`,
                logical_bytes: 1,
                allocated_bytes_estimate: 1,
              })),
              logical_bytes_estimate: 1,
              allocated_bytes_estimate: 1,
              review_required: false,
              inventory_complete: true,
            };
          }
          if (cmd === 'begin_cleanup') return 'clean-1';
          if (cmd === 'poll_cleanup')
            return {
              status: 'running',
              progress: {
                completed_files: 0,
                total_files: 1,
                completed_items: 0,
                total_items: 1,
              },
              error: null,
              report: null,
            };
          return null;
        },
      },
    });
  });
  await page.goto('/');
  await page
    .getByRole('button', { name: 'Analisar computador', exact: true })
    .first()
    .click();
  await expect(page.getByText('Análise concluída').first()).toBeVisible();
}
const plans = (page: Page) =>
  page.evaluate(
    () =>
      (
        window as unknown as {
          __plans: { candidateIds: string[]; action: string }[];
        }
      ).__plans,
  );

test('the default overview selection is accepted by the executor', async ({
  page,
}) => {
  await open(page);
  await page
    .getByRole('button', { name: /^Limpar 1 item/ })
    .first()
    .click();
  await page
    .getByRole('button', { name: 'Enviar 1 item para a Lixeira' })
    .click();
  await expect.poll(() => plans(page)).toHaveLength(1);
  expect((await plans(page))[0]).toMatchObject({
    candidateIds: ['thumbs'],
    action: 'trash',
  });
});

test('Trash items show under System and leave only by permanent deletion', async ({
  page,
}) => {
  await open(page);
  await page.getByRole('button', { name: 'Sistema', exact: true }).click();
  await expect(page.getByText('/fixture/old.iso')).toBeVisible();
  await page.getByRole('button', { name: 'Desmarcar todos' }).click();
  await page.getByRole('checkbox', { name: /Lixeira/ }).check();

  // The impact page explains the conflict instead of offering a doomed plan.
  await page.getByRole('button', { name: 'Revisar impacto' }).click();
  await expect(page.getByText(/já está na Lixeira/)).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Preparar limpeza segura' }),
  ).toBeDisabled();

  await page.getByRole('button', { name: 'Visão geral', exact: true }).click();
  await page
    .getByRole('button', { name: /^Limpar 1 item/ })
    .first()
    .click();
  const dialog = page.getByRole('dialog', {
    name: 'Excluir itens permanentemente?',
  });
  await expect(
    dialog.getByText(/A exclusão permanente é irreversível/),
  ).toBeVisible();
  await dialog.getByRole('button', { name: 'Excluir 1 item' }).click();
  await expect.poll(() => plans(page)).toHaveLength(1);
  expect((await plans(page))[0]).toMatchObject({
    candidateIds: ['old.iso'],
    action: 'permanent',
  });
});

test('a mixed selection sends the rest and says what stays', async ({
  page,
}) => {
  await open(page);
  await page.getByRole('button', { name: 'Sistema', exact: true }).click();
  await page.getByRole('checkbox', { name: /Lixeira/ }).check();
  await page.getByRole('button', { name: 'Visão geral', exact: true }).click();
  await page
    .getByRole('button', { name: /^Limpar 2 itens/ })
    .first()
    .click();
  await expect(page.getByText(/já está na Lixeira/)).toBeVisible();
  await page
    .getByRole('button', { name: 'Enviar 1 item para a Lixeira' })
    .click();
  await expect.poll(() => plans(page)).toHaveLength(1);
  expect((await plans(page))[0]).toMatchObject({
    candidateIds: ['thumbs'],
    action: 'trash',
  });
});

test('pages without selectable items keep the list uncovered', async ({
  page,
}) => {
  await open(page);
  await page
    .getByRole('button', { name: 'Git Worktrees', exact: true })
    .click();
  await expect(
    page.getByText('Nada encontrado nesta categoria.'),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Desmarcar todos' }).click();
  await expect(page.locator('.selection-bar')).toHaveCount(0);

  await page.getByRole('button', { name: 'Sistema', exact: true }).click();
  await expect(page.locator('.selection-bar')).toBeVisible();
  await page.getByLabel('Buscar item ou caminho').fill('nada-com-este-nome');
  await expect(page.getByText(/Mude a busca ou o filtro/)).toBeVisible();
  // Only the thumbnails are in the safe batch while the action is the Trash.
  await expect(
    page.getByRole('button', { name: 'Limpar lote seguro' }),
  ).toBeEnabled();
});
