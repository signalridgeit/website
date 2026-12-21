export const checklists = [
  {
    slug:'switching-it-providers', title:'Switching IT providers',
    summary:'Plan the handoff, track who owns each account and verify that staff can work after the switch.',
    groups:[
      ['Before you give notice',[
        'Review the current agreement for notice dates, exit fees and handoff obligations.',
        'Name one decision maker and a backup. Assign an owner to each task below.',
        'List domains, email, file storage, business apps, phone and internet providers.',
        'Confirm who owns each account, who pays for it and who can authorize a transfer.',
      ]],
      ['Before the switch',[
        'Agree on the handoff date, a fallback plan and who can pause the change.',
        'Request the current device list, network documentation and latest restore test report.',
        'Arrange approved access for the incoming team. Keep credentials off this sheet.',
        'Send staff the new support contact and dates for status updates.',
      ]],
      ['After the switch',[
        'Have staff test email, shared files, printing and critical business applications.',
        'Confirm monitoring, backup coverage and a successful test restore with the new team.',
        'Confirm the outgoing provider’s access has been removed and record any exceptions.',
        'Check the final invoice and schedule a review of outstanding issues.',
      ]],
    ],
  },
  {
    slug:'new-hire-it', title:'New hire IT setup',
    summary:'Coordinate the manager, IT team and new employee from equipment ordering through the first week.',
    groups:[
      ['Before the start date',[
        'Confirm name, role, manager, start time, work location and equipment delivery address.',
        'Ask the manager to approve the apps, shared folders, mailboxes and groups needed.',
        'Check available licenses and agree who approves new purchases.',
        'Prepare the computer, charger and accessories. Record the assigned device in inventory.',
      ]],
      ['On the first day',[
        'Arrange a guided first sign-in and multi-factor authentication enrollment with IT.',
        'Check email, calendar, video meetings and access to the correct shared folders.',
        'Test a real role-specific task using a sample file or training account.',
        'Show the employee where work files belong and how to reach support.',
      ]],
      ['At the end of week one',[
        'Confirm the device appears in the management and protection tools.',
        'Review any missing or unnecessary access with the manager.',
        'Remove temporary permissions and confirm loaner equipment has been returned.',
        'Assign an owner and due date for each remaining issue.',
      ]],
    ],
  },
] as const;
