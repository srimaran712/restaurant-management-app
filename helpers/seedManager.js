import bcrypt from 'bcryptjs';


export async function seedManager(models) {
  const user = models.users;
  const existingManager = await user.findOne({
    where: { role: 'manager' }
  });

  if (!existingManager) {
    await user.create({
     
      user_name: 'Manimaran',
      email: 'manager@mailinator.com',
      password: await bcrypt.hash('Admin@123', 10),
      role: 'manager'
    });

    console.log('Manager account created');
  }
}