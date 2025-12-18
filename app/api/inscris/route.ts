import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { nom, prenom, email, telephone, password } = body;

        // Validation des champs
        if (!nom || !prenom || !email || !telephone || !password) {
            return NextResponse.json(
                { message: 'Tous les champs sont requis.' },
                { status: 400 }
            );
        }

        // Vérifier si l'utilisateur existe déjà
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return NextResponse.json(
                { message: 'Cet email est déjà associé à un compte.' },
                { status: 409 }
            );
        }

        // Hachage du mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // Création de l'utilisateur
        const user = await prisma.user.create({
            data: {
                nom,
                prenom,
                email,
                telephone,
                password: hashedPassword,
            },
        });

        return NextResponse.json(
            { message: 'Inscription réussie !', userId: user.id },
            { status: 201 }
        );
    } catch (error) {
        console.error('Erreur inscription:', error);
        return NextResponse.json(
            { message: 'Une erreur est survenue. Veuillez réessayer.' },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                nom: true,
                prenom: true,
                email: true,
                telephone: true,
                createdAt: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return NextResponse.json(users);
    } catch (error) {
        console.error('Erreur récupération inscrits:', error);
        return NextResponse.json(
            { message: 'Impossible de récupérer la liste des inscrits.' },
            { status: 500 }
        );
    }
}
