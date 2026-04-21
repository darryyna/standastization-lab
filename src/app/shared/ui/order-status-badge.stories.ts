// import type { Meta, StoryObj } from '@storybook/angular';
//
// const meta: Meta<OrderStatusBadgeComponent> = {
//     title: 'Orders/OrderStatusBadge',
//     component: OrderStatusBadgeComponent,
//     tags: ['autodocs'],
//     parameters: {
//         docs: {
//             description: {
//                 component: `
// Відображає поточний статус замовлення відповідно до вимоги **FR-03**.
//
// Можливий ланцюжок статусів:
// \`NEW → PAID → PROCESSING → SHIPPED → DONE\` або \`→ CANCELLED\`
//         `,
//             },
//         },
//     },
//     argTypes: {
//         status: {
//             control: { type: 'select' },
//             options: ['NEW', 'PAID', 'PROCESSING', 'SHIPPED', 'DONE', 'CANCELLED'],
//             description: 'Статус замовлення з API',
//         },
//     },
// };
//
// export default meta;
// type Story = StoryObj<OrderStatusBadgeComponent>;
//
// export const New: Story = {
//     args: { status: 'NEW' },
// };
//
// export const Paid: Story = {
//     args: { status: 'PAID' },
// };
//
// export const Processing: Story = {
//     args: { status: 'PROCESSING' },
// };
//
// export const Shipped: Story = {
//     args: { status: 'SHIPPED' },
// };
//
// export const Done: Story = {
//     args: { status: 'DONE' },
// };
//
// export const Cancelled: Story = {
//     args: { status: 'CANCELLED' },
//     parameters: {
//         docs: {
//             description: {
//                 story: 'Термінальний статус — замовлення скасоване. Зміна статусу після CANCELLED неможлива.',
//             },
//         },
//     },
// };
//
// // ─── All statuses at once ──────────────────
// export const AllStatuses: Story = {
//     render: () => ({
//         template: `
//       <div style="display: flex; flex-direction: column; gap: 8px;">
//         <app-order-status-badge status="NEW" />
//         <app-order-status-badge status="PAID" />
//         <app-order-status-badge status="PROCESSING" />
//         <app-order-status-badge status="SHIPPED" />
//         <app-order-status-badge status="DONE" />
//         <app-order-status-badge status="CANCELLED" />
//       </div>
//     `,
//     }),
//     parameters: {
//         docs: {
//             description: {
//                 story: 'Порівняння всіх можливих станів одночасно для перевірки кольорового кодування.',
//             },
//         },
//     },
// };