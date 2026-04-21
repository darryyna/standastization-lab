// import type { Meta, StoryObj } from '@storybook/angular';
//
// const meta: Meta<ButtonComponent> = {
//     title: 'UI/Button',
//     component: ButtonComponent,
//     tags: ['autodocs'],
//     argTypes: {
//         label: {
//             control: 'text',
//             description: 'Текст кнопки',
//         },
//         variant: {
//             control: { type: 'select' },
//             options: ['primary', 'secondary', 'danger'],
//             description: 'Візуальний стиль кнопки',
//         },
//         disabled: {
//             control: 'boolean',
//             description: 'Вимкнена кнопка',
//         },
//         loading: {
//             control: 'boolean',
//             description: 'Стан завантаження — показує спінер',
//         },
//         clicked: {
//             action: 'clicked',
//             description: 'Подія кліку',
//         },
//     },
// };
//
// export default meta;
// type Story = StoryObj<ButtonComponent>;
//
// export const Default: Story = {
//     args: {
//         label: 'Підтвердити замовлення',
//         variant: 'primary',
//         disabled: false,
//         loading: false,
//     },
// };
//
// export const Secondary: Story = {
//     args: {
//         label: 'Скасувати',
//         variant: 'secondary',
//         disabled: false,
//         loading: false,
//     },
// };
//
// export const Danger: Story = {
//     args: {
//         label: 'Видалити замовлення',
//         variant: 'danger',
//         disabled: false,
//         loading: false,
//     },
// };
//
// export const Disabled: Story = {
//     args: {
//         label: 'Підтвердити замовлення',
//         variant: 'primary',
//         disabled: true,
//         loading: false,
//     },
//     parameters: {
//         docs: {
//             description: {
//                 story: 'Кнопка недоступна — наприклад, коли форма не пройшла валідацію або недостатньо товару на складі.',
//             },
//         },
//     },
// };
//
// export const Loading: Story = {
//     args: {
//         label: 'Підтвердити замовлення',
//         variant: 'primary',
//         disabled: false,
//         loading: true,
//     },
//     parameters: {
//         docs: {
//             description: {
//                 story: 'Стан очікування відповіді від API — наприклад, після відправки POST /api/v1/orders.',
//             },
//         },
//     },
// };